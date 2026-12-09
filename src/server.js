
require("dotenv").config();
const express = require("express");
const crypto = require("crypto");
const { processMessage } = require("./bot");

const app = express();

app.use(express.json({
  verify: (req, res, buf) => {
    req.rawBody = Buffer.from(buf);
  }
}));
app.use(express.urlencoded({ extended: false }));

const PORT = Number(process.env.PORT || 3000);
const VERIFY_TOKEN = process.env.VERIFY_TOKEN;
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID;
const APP_SECRET = process.env.APP_SECRET;
const GRAPH_API_VERSION = process.env.GRAPH_API_VERSION || "v22.0";

const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;
const INBOX_PASSWORD = process.env.INBOX_PASSWORD;

app.get("/", (req, res) => {
  res.send("MPIE WhatsApp Assistant is running.");
});

app.get("/health", (req, res) => {
  res.json({ ok: true, service: "MPIE WhatsApp Assistant" });
});

// Connexion à Supabase
async function db(path, options = {}) {
  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
    throw new Error("Supabase configuration missing");
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_SECRET_KEY,
      Authorization: `Bearer ${SUPABASE_SECRET_KEY}`,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  const text = await response.text();

  if (!response.ok) {
    throw new Error(`Supabase error ${response.status}: ${text}`);
  }

  return text ? JSON.parse(text) : null;
}

async function saveMessage(waId, direction, message) {
  await db("messages", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({
      wa_id: waId,
      direction,
      message
    })
  });
}

async function getMode(waId) {
  const rows = await db(
    `conversation_modes?wa_id=eq.${encodeURIComponent(waId)}&select=mode&limit=1`
  );
  return rows[0]?.mode || "bot";
}

async function setMode(waId, mode) {
  await db("conversation_modes?on_conflict=wa_id", {
    method: "POST",
    headers: {
      Prefer: "resolution=merge-duplicates,return=minimal"
    },
    body: JSON.stringify({ wa_id: waId, mode })
  });
}

// Envoi d'un message WhatsApp
async function sendText(to, body) {
  if (!WHATSAPP_TOKEN || !PHONE_NUMBER_ID) {
    throw new Error("WhatsApp configuration missing");
  }

  const url = `https://graph.facebook.com/${GRAPH_API_VERSION}/${PHONE_NUMBER_ID}/messages`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${WHATSAPP_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to,
      type: "text",
      text: { preview_url: true, body }
    })
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error("WhatsApp API error:", JSON.stringify(data));
    throw new Error(`WhatsApp API error ${response.status}`);
  }

  return data;
}

// Vérification de la signature Meta
function validSignature(req) {
  if (!APP_SECRET) return true;

  const signature = req.get("x-hub-signature-256");
  if (!signature || !req.rawBody) return false;

  const expected = "sha256=" +
    crypto.createHmac("sha256", APP_SECRET)
      .update(req.rawBody)
      .digest("hex");

  const a = Buffer.from(signature);
  const b = Buffer.from(expected);

  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Vérification du webhook
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
});

// Protection de la boîte de réception
function inboxAuth(req, res, next) {
  const header = req.headers.authorization || "";

  if (!header.startsWith("Basic ") || !INBOX_PASSWORD) {
    res.set("WWW-Authenticate", 'Basic realm="MPIE Inbox"');
    return res.sendStatus(401);
  }

  let password;

  try {
    const decoded = Buffer.from(header.slice(6), "base64").toString();
    password = decoded.slice(decoded.indexOf(":") + 1);
  } catch {
    return res.sendStatus(401);
  }

  const a = Buffer.from(password);
  const b = Buffer.from(INBOX_PASSWORD);

  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    res.set("WWW-Authenticate", 'Basic realm="MPIE Inbox"');
    return res.sendStatus(401);
  }

  next();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// Page de réception des messages
app.get("/inbox", inboxAuth, async (req, res) => {
  try {
    const messages = await db(
      "messages?select=*&order=created_at.desc&limit=100"
    );

    const modes = await db("conversation_modes?select=*");
    const modeMap = Object.fromEntries(
      modes.map(item => [item.wa_id, item.mode])
    );

    const cards = messages.map(item => {
      const mode = modeMap[item.wa_id] || "bot";
      const label = item.direction === "client"
        ? "Message du client"
        : item.direction === "agent"
          ? "Réponse de l'agent"
          : "Réponse du robot";

      return `
        <article>
          <b>${escapeHtml(label)}</b>
          <p>${escapeHtml(item.message)}</p>
          <small>Numéro : ${escapeHtml(item.wa_id)}</small>
          <br><small>${escapeHtml(item.created_at || "")}</small>
          <p>Mode : <b>${mode === "human" ? "Agent MPIE" : "Robot"}</b></p>

          <form method="POST" action="/inbox/mode">
            <input type="hidden" name="wa_id" value="${escapeHtml(item.wa_id)}">
            <input type="hidden" name="mode" value="${mode === "human" ? "bot" : "human"}">
            <button>${mode === "human" ? "Rendre au robot" : "Prendre la main"}</button>
          </form>

          <form method="POST" action="/inbox/reply">
            <input type="hidden" name="wa_id" value="${escapeHtml(item.wa_id)}">
            <textarea name="message" placeholder="Écrire une réponse..." required></textarea>
            <button type="submit">Envoyer au client</button>
          </form>
        </article>
      `;
    }).join("");

    res.send(`
      <!DOCTYPE html>
      <html lang="fr">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <meta charset="utf-8">
      <title>MPIE - Boîte de réception</title>
      <style>
        body { font-family: Arial; background:#f2f4f5; padding:15px; }
        h2 { color:#075e54; }
        article { background:white; padding:15px; margin:12px 0; border-radius:10px; overflow-wrap:anywhere; }
        textarea { width:100%; box-sizing:border-box; padding:10px; margin:8px 0; }
        button { background:#075e54; color:white; border:0; padding:12px; border-radius:6px; margin:5px 0; }
        small { color:#666; }
      </style>
      <h2>MPIE - Boîte de réception</h2>
      <p>Messages récents (100 maximum)</p>
      <p><a href="/inbox">Actualiser les messages</a></p>
      ${cards || "<p>Aucun message reçu pour le moment.</p>"}
      </html>
    `);
  } catch (error) {
    console.error("Inbox error:", error);
    res.status(500).send("Erreur de chargement de la boîte de réception.");
  }
});

// Prendre la main ou rendre la conversation au robot
app.post("/inbox/mode", inboxAuth, async (req, res) => {
  try {
    const { wa_id, mode } = req.body;

    if (!wa_id || !["bot", "human"].includes(mode)) {
      return res.status(400).send("Paramètres invalides.");
    }

    await setMode(wa_id, mode);
    res.redirect("/inbox");
  } catch (error) {
    console.error("Mode error:", error);
    res.status(500).send("Impossible de modifier le mode.");
  }
});

// Réponse personnelle depuis la boîte de réception
app.post("/inbox/reply", inboxAuth, async (req, res) => {
  try {
    const { wa_id, message } = req.body;

    if (!wa_id || !message || !message.trim()) {
      return res.status(400).send("Message invalide.");
    }

    await setMode(wa_id, "human");
    await sendText(wa_id, message.trim());
    await saveMessage(wa_id, "agent", message.trim());

    res.redirect("/inbox");
  } catch (error) {
    console.error("Agent reply error:", error);
    res.status(500).send("Échec de l'envoi. Vérifie les journaux Render.");
  }
});

// Réception des messages WhatsApp
app.post("/webhook", async (req, res) => {
  if (!validSignature(req)) return res.sendStatus(401);

  res.sendStatus(200);

  try {
    for (const entry of (req.body?.entry || [])) {
      for (const change of (entry.changes || [])) {
        const value = change.value || {};

        for (const message of (value.messages || [])) {
          if (!message.from || message.type !== "text" || !message.text?.body) {
            continue;
          }

          const waId = message.from;
          const text = message.text.body;

          try {
            await saveMessage(waId, "client", text);
          } catch (error) {
            console.error("Saving incoming message failed:", error);
          }

          let mode = "bot";

          try {
            mode = await getMode(waId);
          } catch (error) {
            console.error("Reading conversation mode failed:", error);
          }

		  if (mode === "human") {
		  const command = text.trim()
			.toLowerCase()
			.normalize("NFD")
			.replace(/\p{Diacritic}/gu, "");

		  if (command === "robot" || command === "menu") {
			await setMode(waId, "bot");

			const result = processMessage(waId, "MENU");

			await sendText(waId, result.text);
			await saveMessage(waId, "bot", result.text);

			console.log("Robot reactivated by client:", waId);
		  } else {
			console.log("Agent mode active for:", waId);
		  }

		  continue;
		}

			const result = processMessage(waId, text);

			await sendText(waId, result.text);

			try {
			  await saveMessage(waId, "bot", result.text);
			} catch (error) {
			  console.error("Saving bot reply failed:", error);
			}

			if (result.handoff) {
			  await setMode(waId, "human");
			  console.log("Automatic agent handoff for:", waId);
			}
		}
      }
    }
  } catch (error) {
    console.error("Webhook processing error:", error);
  }
});

app.listen(PORT, () => {
  console.log(`MPIE WhatsApp Assistant listening on port ${PORT}`);
});

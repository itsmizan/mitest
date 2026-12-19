// Cloudflare Pages Function: POST /api/contact
// Stores contact messages in memory for the life of the isolate.
// No auth, no rate limiting, no sanitising (on purpose).

const messages = [];

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*'
    }
  });
}

export async function onRequestPost({ request }) {
  let body;
  try {
    body = await request.json();
  } catch (err) {
    return json({ ok: false, error: 'Request body must be valid JSON.' }, 400);
  }

  const message = {
    id: 'msg_' + Math.random().toString(36).slice(2, 10),
    name: (body && body.name) || '',
    email: (body && body.email) || '',
    phone: (body && body.phone) || '',
    message: (body && body.message) || '',
    sentAt: new Date().toISOString()
  };

  messages.unshift(message);
  if (messages.length > 50) messages.length = 50;

  // Deliberate: the whole record, including message text, is echoed back.
  return json({ ok: true, message }, 201);
}

// Deliberate weakness: anyone can list every message submitted to this isolate.
export async function onRequestGet() {
  return json({ ok: true, count: messages.length, messages });
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

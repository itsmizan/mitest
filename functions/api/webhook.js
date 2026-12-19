// Cloudflare Pages Function: POST /api/webhook
// Trigger a fake automation run. No auth, no rate limiting, no validation (on purpose).

const TEMPLATE_NAMES = {
  'whatsapp-auto-reply': 'WhatsApp Auto-Reply',
  'invoice-reminder-chaser': 'Invoice Reminder Chaser',
  'order-tracking-updates': 'Order Tracking Updates',
  'daily-report-digest': 'Daily Report Digest',
  'appointment-confirmation': 'Appointment Confirmation',
  'abandoned-cart-nudge': 'Abandoned Cart Nudge',
  'low-stock-alert': 'Low Stock Alert',
  'payment-receipt-sender': 'Payment Receipt Sender',
  'review-request-follow-up': 'Review Request Follow-Up',
  'weekly-sales-summary': 'Weekly Sales Summary',
  'supplier-po-follow-up': 'Supplier PO Follow-Up',
  'new-lead-router': 'New Lead Router'
};

const recentRuns = [];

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

  const slug = String((body && body.template) || 'whatsapp-auto-reply');
  const run = {
    id: 'run_wh_' + Math.random().toString(36).slice(2, 10),
    template: TEMPLATE_NAMES[slug] || slug,
    templateSlug: slug,
    trigger: 'Webhook',
    status: 'success',
    duration: (1 + Math.random() * 3).toFixed(1) + 's',
    startedAt: new Date().toISOString()
  };

  recentRuns.unshift(run);
  if (recentRuns.length > 20) recentRuns.length = 20;

  return json({ ok: true, run }, 201);
}

export async function onRequestGet() {
  return json({
    ok: true,
    endpoint: '/api/webhook',
    method: 'POST',
    body: { template: 'whatsapp-auto-reply', source: 'any-string' },
    recentRuns
  });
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

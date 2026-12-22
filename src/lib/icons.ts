const templateIcons: Record<string, string> = {
  'whatsapp-auto-reply': 'chat',
  'invoice-reminder-chaser': 'receipt',
  'order-tracking-updates': 'package',
  'daily-report-digest': 'chart',
  'abandoned-cart-nudge': 'cart',
  'appointment-confirmation': 'calendar',
  'low-stock-alert': 'alert',
  'payment-receipt-sender': 'card',
  'review-request-follow-up': 'star',
  'weekly-sales-summary': 'trend',
  'supplier-po-follow-up': 'truck',
  'new-lead-router': 'inbox',
};

export function templateIcon(slug: string): string {
  return templateIcons[slug] ?? 'bolt';
}

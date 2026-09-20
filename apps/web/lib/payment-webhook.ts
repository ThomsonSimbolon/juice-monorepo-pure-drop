/**
 * Payment Gateway Webhook Verification Utilities
 * Compatible with Midtrans, Stripe, Xendit, and HMAC-SHA256 standards.
 */

const WEBHOOK_SECRET = process.env.PAYMENT_WEBHOOK_SECRET || 'puresip_payment_webhook_secret_key_2026';

/**
 * Verify HMAC-SHA256 signature for incoming payment webhook payload.
 */
export async function verifyWebhookSignature(
  rawBody: string,
  signature: string,
  secret: string = WEBHOOK_SECRET
): Promise<boolean> {
  if (!signature) return false;

  try {
    const encoder = new TextEncoder();
    const keyData = encoder.encode(secret);
    const key = await crypto.subtle.importKey(
      'raw',
      keyData,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );

    // Convert hex signature string to Uint8Array
    const cleanSig = signature.replace(/^sha256=/, '').trim();
    if (cleanSig.length % 2 !== 0) return false;
    const sigBytes = new Uint8Array(cleanSig.length / 2);
    for (let i = 0; i < cleanSig.length; i += 2) {
      sigBytes[i / 2] = parseInt(cleanSig.substring(i, i + 2), 16);
    }

    const payloadData = encoder.encode(rawBody);
    return await crypto.subtle.verify('HMAC', key, sigBytes, payloadData);
  } catch (err) {
    console.error('Webhook signature verification error:', err);
    return false;
  }
}

/**
 * Generate HMAC-SHA256 signature for testing or webhook client simulation.
 */
export async function generateWebhookSignature(
  rawBody: string,
  secret: string = WEBHOOK_SECRET
): Promise<string> {
  const encoder = new TextEncoder();
  const keyData = encoder.encode(secret);
  const key = await crypto.subtle.importKey(
    'raw',
    keyData,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const payloadData = encoder.encode(rawBody);
  const sigBuffer = await crypto.subtle.sign('HMAC', key, payloadData);
  const bytes = new Uint8Array(sigBuffer);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

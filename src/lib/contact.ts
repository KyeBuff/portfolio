/**
 * Sends contact form messages.
 *
 * Delivery uses Web3Forms (https://web3forms.com), a free form-to-email API that
 * works from a static site. Until PUBLIC_WEB3FORMS_ACCESS_KEY is set, messages go
 * to a mock that only logs them, so the form can be built and tested offline.
 * The access key is public by design: Web3Forms only ever emails the address it
 * was created for.
 */

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export type ContactField = keyof ContactMessage;
export type ContactErrors = Partial<Record<ContactField, string>>;

export interface SendResult {
  ok: boolean;
  error?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactMessage(input: ContactMessage): ContactErrors {
  const errors: ContactErrors = {};
  if (!input.name.trim()) errors.name = 'Enter your name.';
  if (!input.email.trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(input.email.trim())) errors.email = 'Enter an email address like name@example.com.';
  if (!input.message.trim()) errors.message = 'Enter a message.';
  return errors;
}

const ACCESS_KEY: string | undefined = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY;

export function sendContactMessage(input: ContactMessage): Promise<SendResult> {
  return ACCESS_KEY ? sendWithWeb3Forms(input, ACCESS_KEY) : sendWithMock(input);
}

async function sendWithWeb3Forms(input: ContactMessage, accessKey: string): Promise<SendResult> {
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Portfolio enquiry from ${input.name}`,
        from_name: 'Portfolio contact form',
        name: input.name,
        email: input.email,
        message: input.message,
      }),
    });
    const body = (await response.json().catch(() => ({}))) as { success?: boolean; message?: string };
    return response.ok && body.success ? { ok: true } : { ok: false, error: body.message };
  } catch {
    return { ok: false };
  }
}

/** Stands in for the real API: waits like a network call, then succeeds. */
async function sendWithMock(input: ContactMessage): Promise<SendResult> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  console.info('[contact] Mock send. Set PUBLIC_WEB3FORMS_ACCESS_KEY to deliver for real.', input);
  return { ok: true };
}

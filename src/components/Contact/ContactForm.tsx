import { useRef, useState } from 'preact/hooks';
import type { TargetedEvent } from 'preact';
import {
  sendContactMessage,
  validateContactMessage,
  type ContactErrors,
  type ContactField,
  type ContactMessage,
} from '../../lib/contact';

export interface ContactFormProps {
  labels: Record<ContactField, string>;
  submitLabel: string;
  sendingLabel: string;
  successMessage: string;
  errorMessage: string;
}

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const FIELDS: ContactField[] = ['name', 'email', 'message'];
const EMPTY: ContactMessage = { name: '', email: '', message: '' };

export default function ContactForm({ labels, submitLabel, sendingLabel, successMessage, errorMessage }: ContactFormProps) {
  const [values, setValues] = useState<ContactMessage>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [failure, setFailure] = useState('');
  const fieldRefs = useRef<Partial<Record<ContactField, HTMLInputElement | HTMLTextAreaElement | null>>>({});
  const honeypot = useRef<HTMLInputElement>(null);

  const update = (field: ContactField) => (event: TargetedEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.currentTarget.value;
    setValues((v) => ({ ...v, [field]: value }));
    // Clear a field's error as soon as it is fixed, but don't add new ones while typing.
    if (errors[field]) {
      setErrors((e) => ({ ...e, [field]: validateContactMessage({ ...values, [field]: value })[field] }));
    }
  };

  const onSubmit = async (event: TargetedEvent<HTMLFormElement, SubmitEvent>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const found = validateContactMessage(values);
    setErrors(found);
    const firstInvalid = FIELDS.find((f) => found[f]);
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    // Bots fill in every field, including the hidden one; quietly pretend it worked.
    if (honeypot.current?.value) {
      setStatus('sent');
      return;
    }

    setStatus('sending');
    const result = await sendContactMessage(values);
    if (result.ok) {
      setValues(EMPTY);
      setStatus('sent');
    } else {
      setFailure(result.error ? `${errorMessage} (${result.error})` : errorMessage);
      setStatus('failed');
    }
  };

  const field = (name: ContactField, type: 'text' | 'email' | 'textarea', autocomplete?: string) => {
    const id = `contact-${name}`;
    const errorId = `${id}-error`;
    const props = {
      id,
      name,
      value: values[name],
      onInput: update(name),
      required: true,
      autocomplete,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? errorId : undefined,
      class: 'contact-form__input',
    };

    return (
      <div class="contact-form__field">
        <label for={id} class="contact-form__label">
          {labels[name]}
        </label>
        {type === 'textarea' ? (
          <textarea
            {...props}
            rows={5}
            ref={(el) => {
              fieldRefs.current[name] = el;
            }}
          />
        ) : (
          <input
            {...props}
            type={type}
            ref={(el) => {
              fieldRefs.current[name] = el;
            }}
          />
        )}
        {errors[name] && (
          <p id={errorId} class="contact-form__error">
            {errors[name]}
          </p>
        )}
      </div>
    );
  };

  return (
    <form class="contact-form" noValidate onSubmit={onSubmit}>
      <div class="contact-form__row">
        {field('name', 'text', 'name')}
        {field('email', 'email', 'email')}
      </div>
      {field('message', 'textarea')}

      <div class="contact-form__trap" aria-hidden="true">
        <label for="contact-botcheck">Leave this empty</label>
        <input id="contact-botcheck" name="botcheck" type="text" tabIndex={-1} autocomplete="off" ref={honeypot} />
      </div>

      <div class="contact-form__footer">
        <button type="submit" class="btn btn--accent" aria-disabled={status === 'sending' ? 'true' : undefined}>
          {status === 'sending' ? sendingLabel : submitLabel}
        </button>
        <p role="status" class={`contact-form__status${status === 'failed' ? ' is-error' : ''}`}>
          {status === 'sent' ? successMessage : status === 'failed' ? failure : ''}
        </p>
      </div>
    </form>
  );
}

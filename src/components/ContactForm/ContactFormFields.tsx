import { useId, useState } from "preact/hooks";

export interface ContactFormFieldsProps {
  /** Email address referenced in the post-submit confirmation message. */
  contactEmail?: string;
}

/**
 * The interactive part of the contact form. No backend is wired up yet, so
 * submitting is a client-side stub: it prevents the (no-op) HTTP submit,
 * clears the fields, and announces a confirmation via a polite live region.
 * Swap `handleSubmit` for a real fetch()/mailto integration later.
 */
export default function ContactFormFields({
  contactEmail = "hello@kyebuffery.com",
}: ContactFormFieldsProps) {
  const emailId = useId();
  const messageId = useId();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    setSubmitted(true);
    (event.currentTarget as HTMLFormElement).reset();
  };

  return (
    <form class="contact-form__form" onSubmit={handleSubmit}>
      <div class="contact-form__field">
        <label for={emailId} class="contact-form__label type-label">
          Email address
        </label>
        <input
          id={emailId}
          class="contact-form__input"
          type="email"
          name="email"
          autocomplete="email"
          required
          aria-required="true"
        />
      </div>

      <div class="contact-form__field">
        <label for={messageId} class="contact-form__label type-label">
          Message
        </label>
        <textarea
          id={messageId}
          class="contact-form__textarea"
          name="message"
          rows={5}
          required
          aria-required="true"
        />
      </div>

      <button type="submit" class="contact-form__submit type-button">
        Submit
      </button>

      <p class="contact-form__status" role="status" aria-live="polite">
        {submitted
          ? `Thanks for reaching out — I'll reply as soon as I can at ${contactEmail}.`
          : ""}
      </p>
    </form>
  );
}

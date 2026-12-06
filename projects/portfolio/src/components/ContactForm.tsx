import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CONTACT_EMAIL } from '../data';
import { useI18n } from '../i18n';
import { buildMailto, MAX_MAILTO_LENGTH, openUrl } from '../lib/mailto';

type Field = 'name' | 'message';
type Errors = Partial<Record<Field, string>>;

export function ContactForm() {
  const { t } = useI18n();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [attempt, setAttempt] = useState(0);
  const [sent, setSent] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Focus the first invalid field after the errors have rendered.
  useEffect(() => {
    if (errors.name) nameRef.current?.focus();
    else if (errors.message) messageRef.current?.focus();
  }, [attempt]); // eslint-disable-line react-hooks/exhaustive-deps

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = t.contact.errors.nameRequired;
    if (!message.trim()) next.message = t.contact.errors.messageRequired;

    const url = buildMailto(CONTACT_EMAIL, `${t.contact.subject}: ${name.trim()}`, message.trim());
    if (!next.message && url.length > MAX_MAILTO_LENGTH) next.message = t.contact.errors.tooLong;

    setErrors(next);
    setAttempt((n) => n + 1);
    const ok = Object.keys(next).length === 0;
    setSent(ok);
    if (ok) openUrl(url);
  }

  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="cf-name">
          {t.contact.nameLabel} <span className="field__req">({t.contact.required})</span>
        </label>
        <input
          ref={nameRef}
          id="cf-name"
          aria-required="true"
          name="name"
          autoComplete="name"
          maxLength={80}
          value={name}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'cf-name-err' : undefined}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
          }}
        />
        {errors.name && (
          <p id="cf-name-err" className="field__error" role="alert">
            {errors.name}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="cf-message">
          {t.contact.messageLabel} <span className="field__req">({t.contact.required})</span>
        </label>
        <textarea
          ref={messageRef}
          id="cf-message"
          aria-required="true"
          name="message"
          rows={5}
          value={message}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'cf-message-err' : undefined}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
          }}
        />
        {errors.message && (
          <p id="cf-message-err" className="field__error" role="alert">
            {errors.message}
          </p>
        )}
      </div>
      <button type="submit" className="btn btn--primary">
        {t.contact.send}
      </button>
      {/* mailto: does nothing without a configured mail app — always offer the address (review #7). */}
      <p className="form__status" role="status">
        {sent && (
          <>
            {t.contact.sent} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </>
        )}
      </p>
    </form>
  );
}

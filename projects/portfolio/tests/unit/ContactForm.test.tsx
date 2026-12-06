import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ContactForm } from '../../src/components/ContactForm';
import { DICTS, I18nContext } from '../../src/i18n';
import { MAX_MAILTO_LENGTH, openUrl } from '../../src/lib/mailto';

// jsdom cannot navigate to mailto: — mock the navigation helper only.
vi.mock('../../src/lib/mailto', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../src/lib/mailto')>()),
  openUrl: vi.fn(),
}));

const t = DICTS.ru;

function renderForm() {
  render(
    <I18nContext.Provider value={{ lang: 'ru', t, setLang: () => {} }}>
      <ContactForm />
    </I18nContext.Provider>,
  );
  return {
    name: screen.getByLabelText(new RegExp(`^${t.contact.nameLabel}`)),
    message: screen.getByLabelText(new RegExp(`^${t.contact.messageLabel}`)),
    submit: screen.getByRole('button', { name: t.contact.send }),
  };
}

describe('ContactForm', () => {
  beforeEach(() => vi.mocked(openUrl).mockClear());

  it('T07: empty submit shows accessible errors and focuses the first invalid field', async () => {
    const { name, message, submit } = renderForm();
    await userEvent.click(submit);

    const alerts = screen.getAllByRole('alert').map((a) => a.textContent);
    expect(alerts).toEqual([t.contact.errors.nameRequired, t.contact.errors.messageRequired]);
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(message).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveFocus();
    expect(openUrl).not.toHaveBeenCalled();
  });

  it('T08: a valid form opens an encoded mailto: link', async () => {
    const { name, message, submit } = renderForm();
    await userEvent.type(name, 'Әлия');
    await userEvent.type(message, 'Сәлем! Жоба туралы');
    await userEvent.click(submit);

    expect(openUrl).toHaveBeenCalledTimes(1);
    const url = vi.mocked(openUrl).mock.calls[0][0];
    expect(url.startsWith('mailto:')).toBe(true);
    const params = new URLSearchParams(url.split('?')[1]);
    expect(params.get('subject')).toBe(`${t.contact.subject}: Әлия`);
    expect(params.get('body')).toBe('Сәлем! Жоба туралы');
    expect(screen.queryByRole('alert')).toBeNull();
    // Fallback in case no mail app is configured (regression for review #7).
    expect(screen.getByRole('status')).toHaveTextContent(t.contact.sent);
    expect(screen.getByRole('status').querySelector('a[href^="mailto:"]')).not.toBeNull();
  });

  it('T20: required fields are announced before any error (regression for review #7)', () => {
    const { name, message } = renderForm();
    expect(name).toHaveAttribute('aria-required', 'true');
    expect(message).toHaveAttribute('aria-required', 'true');
    expect(name).toHaveAccessibleName(`${t.contact.nameLabel} (${t.contact.required})`);
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('T09: a message whose encoded mailto: link is too long is rejected', async () => {
    const { name, message, submit } = renderForm();
    await userEvent.type(name, 'A');
    // 300 Cyrillic letters ≈ 1800 encoded characters > limit, though only 300 typed.
    await userEvent.click(message);
    await userEvent.paste('қ'.repeat(300));
    await userEvent.click(submit);

    expect(screen.getByRole('alert')).toHaveTextContent(t.contact.errors.tooLong);
    expect(message).toHaveFocus();
    expect(openUrl).not.toHaveBeenCalled();
    expect(encodeURIComponent('қ'.repeat(300)).length).toBeGreaterThan(MAX_MAILTO_LENGTH);
  });

  it('T10: an error disappears as soon as the user fixes the field', async () => {
    const { name, submit } = renderForm();
    await userEvent.click(submit);
    await userEvent.type(name, 'Б');

    expect(name).toHaveAttribute('aria-invalid', 'false');
    expect(screen.queryByText(t.contact.errors.nameRequired)).toBeNull();
    expect(screen.getByText(t.contact.errors.messageRequired)).toBeInTheDocument();
  });
});

import { useState, type SubmitEvent } from 'react';
import { cx } from '@/lib/cx';
import styles from './CoffeeForm.module.css';

const FORM_NAME = 'coffee-with-me';

type Field = 'message' | 'contact';
type Status = 'idle' | 'sending' | 'error';

interface CoffeeFormProps {
  onSubmitted: () => void;
}

export function CoffeeForm({ onSubmitted }: CoffeeFormProps) {
  const [form, setForm] = useState<Record<Field, string>>({ message: '', contact: '' });
  const [focused, setFocused] = useState<Field | null>(null);
  const [status, setStatus] = useState<Status>('idle');

  /** Netlify Forms accepts a urlencoded POST to any page of the site. */
  async function submit() {
    if (!form.message || !form.contact || status === 'sending') return;
    setStatus('sending');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': FORM_NAME, ...form }).toString(),
      });
      if (!response.ok) throw new Error(`Form submission failed with status ${response.status}`);
      onSubmitted();
    } catch {
      setStatus('error');
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    void submit();
  }

  const fieldProps = (field: Field) => ({
    id: field,
    name: field,
    required: true,
    className: styles.coffeeInput,
    value: form[field],
    onChange: (event: { target: { value: string } }) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
    },
    onFocus: () => {
      setFocused(field);
    },
    onBlur: () => {
      setFocused(null);
    },
  });

  const labelClass = (field: Field) =>
    cx(styles.coffeeLabel, (focused === field || form[field] !== '') && styles.active);

  return (
    <form
      autoComplete="off"
      name={FORM_NAME}
      method="post"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <p className={styles.honeypot}>
        <label>
          Leave this empty: <input name="bot-field" tabIndex={-1} />
        </label>
      </p>
      <div className={styles.coffeeForm}>
        <div className={styles.coffeeQues}>
          <label className={labelClass('message')} htmlFor="message">
            Your message
          </label>
          <textarea cols={40} rows={3} {...fieldProps('message')} />
        </div>
        <div className={styles.coffeeQues}>
          <label className={labelClass('contact')} htmlFor="contact">
            Contact handle
          </label>
          <input type="text" {...fieldProps('contact')} />
        </div>
      </div>
      <div className={styles.coffeeSubmitWrapper}>
        <input
          className={styles.coffeeSubmit}
          type="submit"
          value={status === 'sending' ? 'Sending…' : 'Send'}
          disabled={status === 'sending'}
        />
        {status === 'error' && (
          <p className={styles.coffeeError} role="alert">
            That didn&apos;t go through. Please try again, or reach me through the contact links.
          </p>
        )}
      </div>
    </form>
  );
}

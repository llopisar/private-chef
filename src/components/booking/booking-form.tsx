'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Locale } from '@/lib/locales';
import { bookingRequestSchema } from '@/lib/validation/booking';
import type { Messages } from '@/lib/i18n';

interface BookingFormProps {
  locale: Locale;
  messages: Messages;
}

export function BookingForm({ locale, messages }: BookingFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);

    const payload = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      preferredLanguage: String(formData.get('preferredLanguage') ?? locale),
      dateFlexibility: String(formData.get('dateFlexibility') ?? ''),
      location: String(formData.get('location') ?? ''),
      guestCount: Number(formData.get('guestCount') ?? 0),
      occasionType: String(formData.get('occasionType') ?? ''),
      dietaryNotes: String(formData.get('dietaryNotes') ?? ''),
      proposalNotes: String(formData.get('proposalNotes') ?? '')
    };

    const validated = bookingRequestSchema.safeParse(payload);

    if (!validated.success) {
      setLoading(false);
      setError(messages.booking.validationError);
      return;
    }

    const response = await fetch('/api/booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validated.data)
    });

    setLoading(false);

    if (!response.ok) {
      setError(messages.booking.submitError);
      return;
    }

    router.push(`/${locale}/booking/success`);
  }

  return (
    <form
      action={async (formData) => {
        await handleSubmit(formData);
      }}
      className="surface-card space-y-4"
    >
      <Field label={messages.booking.fields.name} name="name" required />
      <Field label={messages.booking.fields.email} name="email" type="email" required />
      <Field label={messages.booking.fields.phone} name="phone" required />

      <label className="block text-sm">
        <span className="mb-1 block text-charcoal/80">{messages.booking.fields.preferredLanguage}</span>
        <select
          name="preferredLanguage"
          defaultValue={locale}
          className="w-full rounded-xl border border-sand bg-white px-3 py-2"
        >
          <option value="en">English</option>
          <option value="es">Espanol</option>
          <option value="pt">Portugues</option>
        </select>
      </label>

      <Field label={messages.booking.fields.dateFlexibility} name="dateFlexibility" required />
      <Field label={messages.booking.fields.location} name="location" required />
      <Field label={messages.booking.fields.guestCount} name="guestCount" type="number" min={1} max={20} required />
      <Field label={messages.booking.fields.occasionType} name="occasionType" required />

      <label className="block text-sm">
        <span className="mb-1 block text-charcoal/80">{messages.booking.fields.dietaryNotes}</span>
        <textarea
          name="dietaryNotes"
          rows={3}
          className="w-full rounded-xl border border-sand bg-white px-3 py-2"
        />
      </label>

      <label className="block text-sm">
        <span className="mb-1 block text-charcoal/80">{messages.booking.fields.proposalNotes}</span>
        <textarea
          name="proposalNotes"
          rows={4}
          className="w-full rounded-xl border border-sand bg-white px-3 py-2"
        />
      </label>

      <button
        type="submit"
        className="w-full rounded-full bg-charcoal px-5 py-3 text-sm font-semibold text-ivory disabled:opacity-70"
        disabled={loading}
      >
        {loading ? messages.booking.submitting : messages.booking.submit}
      </button>

      <p className="text-xs text-charcoal/60">{messages.common.responsePromise}</p>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
    </form>
  );
}

function Field({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-charcoal/80">{label}</span>
      <input {...props} className="w-full rounded-xl border border-sand bg-white px-3 py-2" />
    </label>
  );
}

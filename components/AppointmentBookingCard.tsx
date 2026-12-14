'use client';

import React, { useState } from 'react';
import { CalendarCheck, Clock, MapPin, Video } from 'lucide-react';
import { useStore } from './StoreContext';

const DATE_OPTIONS = [
  'Mon · Dec 15',
  'Tue · Dec 16',
  'Wed · Dec 17',
  'Thu · Dec 18',
  'Fri · Dec 19',
  'Sat · Dec 20',
];

const TIME_SLOTS = [
  '10:00 AM EST',
  '11:30 AM EST',
  '1:00 PM EST',
  '2:30 PM EST',
  '4:00 PM EST',
  '5:15 PM EST',
];

export function AppointmentBookingCard() {
  const { user, createAppointment, showToast } = useStore();
  const [dateLabel, setDateLabel] = useState(DATE_OPTIONS[1]);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [consultationType, setConsultationType] = useState<'virtual' | 'in-salon'>('virtual');
  const [fullName, setFullName] = useState(user?.displayName ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const apiRes = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName || user?.displayName || 'Collector',
          email: email || user?.email || '',
          phone,
          dateLabel,
          timeSlot,
          consultationType,
          notes,
        }),
      });
      const data = await apiRes.json();
      if (!apiRes.ok) {
        showToast(data?.error || 'Please check your booking details.');
        return;
      }

      const saved = await createAppointment({
        fullName: fullName || user?.displayName || 'Collector',
        email: email || user?.email || '',
        phone,
        dateLabel,
        timeSlot,
        consultationType,
        notes,
      });

      if (saved) {
        setConfirmedId(saved.appointmentId);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-10">
      {confirmedId ? (
        <div className="py-8 text-center space-y-4">
          <CalendarCheck className="w-10 h-10 text-light-primary mx-auto" />
          <h3 className="font-display text-3xl text-light-on-surface">
            Private Viewing Reserved
          </h3>
          <p className="text-sm text-light-on-surface-variant max-w-md mx-auto leading-relaxed">
            Reference <span className="font-mono text-light-primary">{confirmedId}</span> is locked for{' '}
            <strong className="text-light-on-surface">{dateLabel}</strong> at{' '}
            <strong className="text-light-on-surface">{timeSlot}</strong> (
            {consultationType === 'in-salon' ? 'Fifth Avenue Private Salon' : 'Encrypted Daylight Video'}).
          </p>
          <button
            type="button"
            onClick={() => setConfirmedId(null)}
            className="mt-4 px-6 py-2.5 border border-light-primary text-light-primary text-xs uppercase tracking-widest hover:bg-light-surface-container-low transition-colors"
          >
            Schedule Another Viewing
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Consultation Mode */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary mb-3">
              01. Viewing Format
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setConsultationType('virtual')}
                className={`p-4 border text-left transition-colors ${
                  consultationType === 'virtual'
                    ? 'border-light-primary bg-light-surface-variant/60'
                    : 'border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <div className="flex items-center gap-2 font-medium text-sm text-light-on-surface mb-1">
                  <Video className="w-4 h-4 text-light-primary" />
                  Live Daylight Video Room
                </div>
                <p className="text-xs text-light-on-surface-variant">
                  Compare 3–5 hand-picked stones under north daylight & 10× macro loupe.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setConsultationType('in-salon')}
                className={`p-4 border text-left transition-colors ${
                  consultationType === 'in-salon'
                    ? 'border-light-primary bg-light-surface-variant/60'
                    : 'border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <div className="flex items-center gap-2 font-medium text-sm text-light-on-surface mb-1">
                  <MapPin className="w-4 h-4 text-light-primary" />
                  Fifth Avenue Salon Viewing
                </div>
                <p className="text-xs text-light-on-surface-variant">
                  Private suite inspection in Manhattan with our Chief GIA Gemologist.
                </p>
              </button>
            </div>
          </div>

          {/* Date Selector */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary mb-3">
              02. Preferred Date &amp; Time
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              {DATE_OPTIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDateLabel(d)}
                  className={`px-3.5 py-2 text-xs font-mono border transition-colors ${
                    dateLabel === d
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'border-light-outline-variant text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTimeSlot(slot)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-mono border transition-colors ${
                    timeSlot === slot
                      ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                      : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-secondary'
                  }`}
                >
                  <Clock className="w-3 h-3" />
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Client Details */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-light-secondary mb-3">
              03. Client Brief
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                maxLength={120}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                className="px-3.5 py-2.5 bg-light-surface border border-light-outline-variant text-sm focus:outline-none focus:border-light-primary"
              />
              <input
                type="email"
                required
                maxLength={180}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="px-3.5 py-2.5 bg-light-surface border border-light-outline-variant text-sm focus:outline-none focus:border-light-primary"
              />
              <input
                type="tel"
                required
                maxLength={40}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Direct Phone / WhatsApp"
                className="px-3.5 py-2.5 bg-light-surface border border-light-outline-variant text-sm focus:outline-none focus:border-light-primary sm:col-span-2"
              />
              <textarea
                rows={3}
                maxLength={500}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share target gemstone SKUs, carat range, metal tone, or timeline..."
                className="px-3.5 py-2.5 bg-light-surface border border-light-outline-variant text-sm focus:outline-none focus:border-light-primary sm:col-span-2"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 bg-light-primary text-light-on-primary text-xs font-semibold tracking-[0.16em] uppercase hover:bg-light-primary-container transition-colors disabled:opacity-50"
          >
            {submitting ? 'Confirming Private Appointment...' : 'Confirm Private Gemologist Viewing'}
          </button>
        </form>
      )}
    </div>
  );
}

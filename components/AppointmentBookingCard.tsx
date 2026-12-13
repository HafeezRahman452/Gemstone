'use client';

import React, { useState } from 'react';
import { Calendar, Check, ChevronLeft, ChevronRight, Play, ShieldCheck } from 'lucide-react';
import { IMAGES } from '@/lib/images';
import { useStore } from './StoreContext';

const TIME_SLOTS = [
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:30 PM',
  '1:00 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '4:00 PM',
  '4:30 PM',
  '5:30 PM',
];

const MONTHS = [
  { name: 'April 2026', offset: 3, days: 30 },
  { name: 'May 2026', offset: 5, days: 31 },
  { name: 'June 2026', offset: 1, days: 30 },
];

export function AppointmentBookingCard() {
  const { setIsVideoTourOpen } = useStore();
  const [monthIdx, setMonthIdx] = useState(0);
  const [selectedDay, setSelectedDay] = useState(21);
  const [selectedSlot, setSelectedSlot] = useState('11:00 AM');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const month = MONTHS[monthIdx];
  const emptyCells = Array.from({ length: month.offset }, (_, i) => i);
  const dayNumbers = Array.from({ length: month.days }, (_, i) => i + 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-light-surface-container-lowest rounded-xl shadow-lg border border-light-outline-variant p-6 lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      {/* Column 1: Virtual Video Preview */}
      <div className="lg:col-span-3 flex flex-col gap-gutter-md">
        <div
          onClick={() => setIsVideoTourOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setIsVideoTourOpen(true);
          }}
          className="relative rounded-md overflow-hidden aspect-[4/3] bg-light-primary border border-light-outline-variant group cursor-pointer"
        >
          <img
            src={IMAGES.bespoke_ring_craft}
            alt="Virtual Consultation Atelier Studio"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <span className="w-12 h-12 rounded-full bg-light-surface-container-lowest/95 text-light-primary flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Play className="w-5 h-5 fill-current ml-0.5" />
            </span>
          </div>
          <span className="absolute top-2.5 left-2.5 bg-black/65 text-light-on-primary font-body text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-sm">
            Watch How It Works
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <h3 className="font-display text-title-lg font-medium text-light-on-surface">
            Virtual Consultation
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant">
            30 min · Meet virtually for a personalized consultation at a date and time that works for you.
          </p>
        </div>
      </div>

      {/* Column 2: Interactive Calendar */}
      <div className="lg:col-span-3 flex flex-col gap-gutter-sm lg:border-l lg:border-light-outline-variant lg:pl-gutter-lg">
        <div className="flex items-center justify-between mb-1">
          <button
            type="button"
            aria-label="Previous month"
            disabled={monthIdx === 0}
            onClick={() => {
              setMonthIdx((i) => Math.max(0, i - 1));
              setSelectedDay(15);
            }}
            className="p-1 text-light-on-surface-variant hover:text-light-primary disabled:opacity-30 rounded-full hover:bg-light-surface-container"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-display text-title-lg font-medium text-light-on-surface">
            {month.name}
          </span>
          <button
            type="button"
            aria-label="Next month"
            disabled={monthIdx === MONTHS.length - 1}
            onClick={() => {
              setMonthIdx((i) => Math.min(MONTHS.length - 1, i + 1));
              setSelectedDay(14);
            }}
            className="p-1 text-light-on-surface-variant hover:text-light-primary disabled:opacity-30 rounded-full hover:bg-light-surface-container"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center font-body text-[11px] font-semibold text-light-on-surface-variant uppercase pb-1">
          <span>Su</span>
          <span>Mo</span>
          <span>Tu</span>
          <span>We</span>
          <span>Th</span>
          <span>Fr</span>
          <span>Sa</span>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center font-body text-label-md tabular-nums">
          {emptyCells.map((i) => (
            <span key={`empty-${i}`} />
          ))}
          {dayNumbers.map((day) => {
            const isPast = monthIdx === 0 && day < 14;
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                disabled={isPast}
                onClick={() => setSelectedDay(day)}
                className={`py-1.5 rounded-full transition-colors ${
                  isPast
                    ? 'text-light-outline/40 cursor-not-allowed'
                    : isSelected
                    ? 'bg-light-primary text-light-on-primary font-bold'
                    : 'text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Column 3: Time Slot Selection */}
      <div className="lg:col-span-3 flex flex-col gap-gutter-sm lg:border-l lg:border-light-outline-variant lg:pl-gutter-lg">
        <span className="font-body text-label-sm font-semibold uppercase tracking-wider text-light-on-surface-variant">
          {month.name.split(' ')[0]} {selectedDay}, {month.name.split(' ')[1]} · Select Time
        </span>
        <div className="grid grid-cols-2 gap-gutter-xs">
          {TIME_SLOTS.map((slot) => {
            const active = selectedSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className={`py-1.5 px-2 border rounded-sm font-body text-label-sm tabular-nums transition-colors ${
                  active
                    ? 'border-light-primary bg-light-primary text-light-on-primary font-medium'
                    : 'border-light-outline-variant text-light-on-surface hover:border-light-primary'
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
        <span className="font-body text-[11px] text-light-secondary font-medium pt-1">
          EST Time Zone · Video Studio Link Sent via Email
        </span>
      </div>

      {/* Column 4: Appointment Form */}
      <div className="lg:col-span-3 lg:border-l lg:border-light-outline-variant lg:pl-gutter-lg">
        {submitted ? (
          <div className="bg-light-surface-container-low border border-light-primary/30 rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <div className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <h4 className="font-display text-title-lg font-medium text-light-on-surface">
              Consultation Confirmed
            </h4>
            <p className="font-body text-body-md text-light-on-surface-variant">
              We have reserved <strong className="text-light-on-surface">{month.name.split(' ')[0]} {selectedDay}</strong> at{' '}
              <strong className="text-light-on-surface">{selectedSlot} EST</strong> for {fullName}.
            </p>
            <div className="flex items-center gap-2 text-light-primary font-body text-label-sm pt-1">
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Salon invite sent to {email}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFullName('');
                setEmail('');
                setPhone('');
                setNotes('');
              }}
              className="mt-2 self-start font-body text-label-sm uppercase tracking-wider text-light-secondary underline underline-offset-4"
            >
              Book Another Session
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm">
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full Name *"
              aria-label="Full Name"
              className="w-full px-gutter-md py-2 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address *"
              aria-label="Email Address"
              className="w-full px-gutter-md py-2 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number *"
              aria-label="Phone Number"
              className="w-full px-gutter-md py-2 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
            />
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Gemstone or Design Note"
              aria-label="Comments"
              className="w-full px-gutter-md py-2 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none resize-none"
            />
            <button
              type="submit"
              className="w-full mt-1 py-2.5 bg-light-primary text-light-on-primary rounded-sm font-body text-label-md uppercase tracking-wider hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
            >
              Schedule Your Consultation
            </button>
            <div className="flex items-center gap-1.5 text-[11px] text-light-on-surface-variant pt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-light-secondary shrink-0" />
              <span>Private 1-on-1 viewing with our GIA gemologist</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

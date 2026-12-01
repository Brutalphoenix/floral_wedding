import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MessageCircleHeart,
  Send,
  Users,
  AlertCircle,
} from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { BotanicalDivider, BotanicalSpraySvg } from './FloralOrnaments';
import { buildRsvpMessage, buildRsvpWhatsAppUrl } from '../utils/calendar';

interface FormErrors {
  guestName?: string;
  guestCount?: string;
}

export const RsvpSection: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState<number>(2);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [openedUrl, setOpenedUrl] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!guestName.trim()) {
      nextErrors.guestName = 'Please enter your full name before continuing to WhatsApp.';
    } else if (guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter at least 2 characters for your name.';
    }

    if (attending === 'yes' && (guestCount < 1 || guestCount > weddingConfig.rsvp.maxGuests)) {
      nextErrors.guestCount = `Please choose between 1 and ${weddingConfig.rsvp.maxGuests} guests.`;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const url = buildRsvpWhatsAppUrl({
      guestName,
      attending,
      guestCount,
      message,
    });

    setOpenedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const previewText = buildRsvpMessage({
    guestName: guestName.trim() || 'Rahul',
    attending,
    guestCount,
    message: message.trim() || undefined,
  });

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-rsvp-floral paper-texture py-16 sm:py-24"
    >
      {/* Unique Floral Corner Artwork Around RSVP */}
      <img
        src={weddingConfig.images.watercolorCornerRoses}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 w-48 sm:w-72 opacity-80 watercolor-blend scale-x-[-1] select-none"
      />
      <img
        src={weddingConfig.images.watercolorCornerRoses}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 w-48 sm:w-72 opacity-80 watercolor-blend -scale-y-100 select-none"
      />
      <BotanicalSpraySvg
        variant="lavender"
        className="pointer-events-none absolute top-1/3 -left-8 w-40 opacity-50 hidden lg:block"
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#844F5D]">
            Kindly Reply By {weddingConfig.rsvp.respondByDate}
          </p>
          <h2 className="font-[Playfair_Display] text-3xl sm:text-4xl lg:text-[42px] text-[#2E2728] mt-1.5">
            RSVP to Celebrate With Us
          </h2>
          <BotanicalDivider className="my-4" />
          <p className="text-sm sm:text-base text-[#514346]">
            Confirm your presence below. Your response will open directly in WhatsApp so you can review and press <strong>Send</strong>.
          </p>
        </div>

        {/* Stationery Card with Ornate Floral Border */}
        <div className="vellum-card rounded-3xl p-6 sm:p-10 relative overflow-hidden border-2 border-[#C6A46A]/45">
          {/* Inner Delicate Double Stationery Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C98291]/25"
          />

          <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-6">
            {/* Guest Name */}
            <div>
              <label
                htmlFor="rsvp-guest-name"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#522432] mb-2"
              >
                Guest Name <span className="text-[#BA1A1A]">*</span>
              </label>
              <input
                id="rsvp-guest-name"
                name="guestName"
                type="text"
                required
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  if (errors.guestName) setErrors((prev) => ({ ...prev, guestName: undefined }));
                }}
                placeholder="e.g. Rahul & Family"
                aria-invalid={Boolean(errors.guestName)}
                aria-describedby={errors.guestName ? 'rsvp-name-error' : undefined}
                className="w-full px-4 py-3.5 rounded-xl bg-[#FFF9F3]/95 border border-[#C6A46A]/45 text-[#2E2728] placeholder:text-[#837376] focus:outline-none focus:border-[#844F5D] focus:ring-2 focus:ring-[#F5DDE2] transition-all"
              />
              {errors.guestName && (
                <p
                  id="rsvp-name-error"
                  role="alert"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#BA1A1A]"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.guestName}</span>
                </p>
              )}
            </div>

            {/* Attendance Confirmation */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#522432] mb-2">
                Attendance Confirmation <span className="text-[#BA1A1A]">*</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Attendance confirmation">
                <button
                  type="button"
                  role="radio"
                  aria-checked={attending === 'yes'}
                  onClick={() => setAttending('yes')}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    attending === 'yes'
                      ? 'bg-[#F5DDE2]/75 border-[#844F5D] text-[#522432] shadow-sm'
                      : 'bg-[#FFF9F3]/85 border-[#C6A46A]/35 text-[#514346] hover:bg-[#F5DDE2]/35'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      attending === 'yes'
                        ? 'border-[#844F5D] bg-[#844F5D] text-[#FFF9F3]'
                        : 'border-[#C6A46A]'
                    }`}
                  >
                    {attending === 'yes' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Yes, I will attend</p>
                    <p className="text-[11px] opacity-80">Joyfully joining the celebration</p>
                  </div>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={attending === 'no'}
                  onClick={() => setAttending('no')}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    attending === 'no'
                      ? 'bg-[#E5DDF2]/80 border-[#844F5D] text-[#522432] shadow-sm'
                      : 'bg-[#FFF9F3]/85 border-[#C6A46A]/35 text-[#514346] hover:bg-[#E5DDF2]/40'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      attending === 'no'
                        ? 'border-[#844F5D] bg-[#844F5D] text-[#FFF9F3]'
                        : 'border-[#C6A46A]'
                    }`}
                  >
                    {attending === 'no' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Regretfully unable to attend</p>
                    <p className="text-[11px] opacity-80">Sending warm blessings from afar</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Number of Guests */}
            <div>
              <label
                htmlFor="rsvp-guest-count"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#522432] mb-2"
              >
                Number of Guests
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-[#844F5D] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="rsvp-guest-count"
                  name="guestCount"
                  disabled={attending === 'no'}
                  value={attending === 'no' ? 0 : guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#FFF9F3]/95 border border-[#C6A46A]/45 text-[#2E2728] focus:outline-none focus:border-[#844F5D] focus:ring-2 focus:ring-[#F5DDE2] disabled:opacity-55 disabled:cursor-not-allowed transition-all"
                >
                  {attending === 'no' ? (
                    <option value={0}>0 Guests (Unable to attend)</option>
                  ) : (
                    Array.from({ length: weddingConfig.rsvp.maxGuests }, (_, i) => i + 1).map(
                      (n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      )
                    )
                  )}
                </select>
              </div>
              {errors.guestCount && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#BA1A1A]">
                  {errors.guestCount}
                </p>
              )}
            </div>

            {/* Optional Personal Message */}
            <div>
              <label
                htmlFor="rsvp-message"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#522432] mb-2"
              >
                Personal Note or Blessings <span className="text-[#837376] font-normal">(Optional)</span>
              </label>
              <textarea
                id="rsvp-message"
                name="message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Excited to celebrate with you! Any dietary notes or arrival details..."
                className="w-full px-4 py-3 rounded-xl bg-[#FFF9F3]/95 border border-[#C6A46A]/45 text-[#2E2728] placeholder:text-[#837376] focus:outline-none focus:border-[#844F5D] focus:ring-2 focus:ring-[#F5DDE2] transition-all resize-y"
              />
            </div>

            {/* Message Preview */}
            <div className="rounded-2xl bg-[#FFF9F3]/80 border border-dashed border-[#C6A46A]/55 p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#735C00] mb-1.5">
                <MessageCircleHeart className="w-3.5 h-3.5 text-[#C98291]" />
                <span>WhatsApp Message Preview</span>
              </div>
              <pre className="whitespace-pre-wrap font-[Plus_Jakarta_Sans] text-xs sm:text-sm text-[#514346] leading-relaxed">
                {previewText}
              </pre>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-full bg-[#844F5D] hover:bg-[#693846] text-[#FFF9F3] border border-[#C6A46A]/55 shadow-[0_12px_28px_rgba(132,79,93,0.28)] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-2.5 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send RSVP via WhatsApp</span>
            </button>

            <p className="text-center text-xs text-[#514346]">
              Clicking above opens WhatsApp ({weddingConfig.rsvp.whatsappDisplay}) with your formatted RSVP so you can review and press <strong>Send</strong>.
            </p>

            {/* Post-Click Clarification & Direct Fallback Link */}
            {openedUrl && (
              <div
                role="status"
                className="rounded-2xl bg-[#A7B59A]/20 border border-[#51634D]/35 p-4 text-sm text-[#2E2728] space-y-2"
              >
                <p className="font-semibold text-[#3A4B37]">
                  WhatsApp is ready for you to review and send your RSVP.
                </p>
                <p className="text-xs text-[#514346]">
                  Please press <strong>Send</strong> inside WhatsApp to complete your reply. If WhatsApp did not open automatically,{' '}
                  <a
                    href={openedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#844F5D] underline"
                  >
                    <span>tap here to open WhatsApp</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  .
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

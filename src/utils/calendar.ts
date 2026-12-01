import { weddingConfig } from '../config/weddingConfig';

export interface CalendarEventInput {
  title: string;
  isoStart: string;
  isoEnd: string;
  location: string;
  description: string;
}

/**
 * Generates and triggers download of an .ics calendar file for a wedding event.
 */
export function downloadCalendarEvent(event: CalendarEventInput): void {
  const escapeIcs = (text: string) =>
    text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

  const uid = `${event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${event.isoStart}@vihaan-kavya-wedding`;
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vihaan & Kavya Wedding//Floral Garden Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTART;TZID=Asia/Kolkata:${event.isoStart}`,
    `DTEND;TZID=Asia/Kolkata:${event.isoEnd}`,
    `SUMMARY:${escapeIcs(event.title)}`,
    `LOCATION:${escapeIcs(event.location)}`,
    `DESCRIPTION:${escapeIcs(event.description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export interface RsvpPayload {
  guestName: string;
  attending: 'yes' | 'no';
  guestCount: number;
  message?: string;
}

/**
 * Formats the WhatsApp RSVP message and builds the wa.me click-to-chat URL.
 */
export function buildRsvpMessage(payload: RsvpPayload): string {
  const attendanceLabel =
    payload.attending === 'yes' ? 'Yes, I will attend' : 'Regretfully unable to attend';
  const guestsLine = payload.attending === 'yes' ? String(payload.guestCount) : '0 (Declined)';
  const trimmedMsg = payload.message?.trim();

  const lines = [
    weddingConfig.rsvp.messageHeader,
    '',
    `Guest Name: ${payload.guestName.trim()}`,
    `Attendance: ${attendanceLabel}`,
    `Number of Guests: ${guestsLine}`,
  ];

  if (trimmedMsg) {
    lines.push(`Message: ${trimmedMsg}`);
  }

  return lines.join('\n');
}

export function buildRsvpWhatsAppUrl(payload: RsvpPayload): string {
  const formatted = buildRsvpMessage(payload);
  const encoded = encodeURIComponent(formatted);
  return `https://wa.me/${weddingConfig.rsvp.whatsappNumber}?text=${encoded}`;
}

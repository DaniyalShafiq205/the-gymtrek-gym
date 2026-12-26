import { siteConfig } from "@/config/site";

export interface WhatsAppIntentOptions {
  /** Message sent when siteConfig.bookingMode === "live" */
  liveMessage: string;
  /** Optional explicit override when siteConfig.bookingMode === "pre-launch" */
  preLaunchMessage?: string;
  /** Force exact message regardless of bookingMode (e.g. waitlist) */
  preserveExact?: boolean;
}

function resolveWhatsAppMessage(
  input: string | WhatsAppIntentOptions
): string {
  if (typeof input === "string") {
    if (siteConfig.bookingMode === "live") return input;
    if (input.includes("I'd like to book")) {
      return input.replace(
        "I'd like to book",
        "I'd like to pre-book / reserve an early-access slot for"
      );
    }
    return `${input} (Pre-launch inquiry)`;
  }

  if (input.preserveExact || siteConfig.bookingMode === "live") {
    return input.liveMessage;
  }

  if (input.preLaunchMessage) return input.preLaunchMessage;

  if (input.liveMessage.includes("I'd like to book")) {
    return input.liveMessage.replace(
      "I'd like to book",
      "I'd like to pre-book / reserve an early-access slot for"
    );
  }

  return input.liveMessage;
}

/**
 * Builds a clean URL-encoded 1-click wa.me link with pre-filled context & intake questions.
 */
export function buildWhatsAppUrl(
  intent?: string | WhatsAppIntentOptions
): string {
  const defaultLive = `${siteConfig.whatsappGreeting} ${siteConfig.name}, I'd like to book a service in ${siteConfig.city}.\n\n- Service needed: \n- Area / Location: \n- Preferred day & time: `;
  const defaultPreLaunch = `${siteConfig.whatsappGreeting} ${siteConfig.name}, I'd like to reserve an early-access priority slot in ${siteConfig.city}.\n\n- Service interested in: \n- Area / Location: `;

  const finalMessage = intent
    ? resolveWhatsAppMessage(intent)
    : siteConfig.bookingMode === "live"
      ? defaultLive
      : defaultPreLaunch;

  const encodedText = encodeURIComponent(finalMessage);
  const rawPhone = siteConfig.whatsappNumber.trim();
  const digitsOnly = rawPhone.replace(/\D/g, "");

  if (rawPhone.startsWith("REPLACE_ME") || digitsOnly.length < 10) {
    return `https://wa.me/?text=${encodedText}`;
  }

  return `https://wa.me/${digitsOnly}?text=${encodedText}`;
}

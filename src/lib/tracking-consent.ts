export const consentKey = "ortix-tracking-consent";
export const consentChangeEvent = "ortix-tracking-consent-change";
export const consentVersion = "accept-v3";
export type ConsentChoice = "accept" | "reject";

let memoryChoice: ConsentChoice | undefined;

export function getTrackingChoice(): ConsentChoice | null {
  try {
    const saved = localStorage.getItem(consentKey);
    return memoryChoice ?? (saved === consentVersion ? "accept" : saved === "reject" ? "reject" : null);
  } catch {
    return memoryChoice ?? null;
  }
}

export function syncTrackingCookie(choice: ConsentChoice | null) {
  const value = choice === "accept" ? consentVersion : "reject";
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  try {
    document.cookie = `${consentKey}=${value}; Path=/; SameSite=Lax; Max-Age=31536000${secure}`;
  } catch {
    // Server-side tracking will remain disabled if cookies are unavailable.
  }
}

export function setTrackingChoice(choice: ConsentChoice) {
  try {
    localStorage.setItem(consentKey, choice === "accept" ? consentVersion : choice);
    memoryChoice = undefined;
  } catch {
    memoryChoice = choice;
  }
  syncTrackingCookie(choice);
  window.dispatchEvent(new Event(consentChangeEvent));
}

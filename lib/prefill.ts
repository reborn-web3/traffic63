/**
 * Lets any button on the page pre-fill the contact form with what the visitor
 * chose (a plan, a service, a niche) and scroll to it. Falls back to /contacts
 * when the current page has no form.
 */
export const PREFILL_EVENT = "t63:prefill";

export function goToForm(message?: string) {
  if (typeof window === "undefined") return;
  const el = document.getElementById("contact");
  if (!el) {
    window.location.href = "/contacts";
    return;
  }
  if (message) {
    window.dispatchEvent(new CustomEvent<string>(PREFILL_EVENT, { detail: message }));
  }
  const header = document.getElementById("header");
  const top = el.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 80);
  window.scrollTo({ top, behavior: "smooth" });
}

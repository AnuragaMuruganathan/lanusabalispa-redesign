import { scrollToId } from "./scroll";

/** Pre-select a treatment in the booking form and scroll to it. */
export function bookTreatment(name?: string) {
  if (name) window.dispatchEvent(new CustomEvent("lanusa:book", { detail: name }));
  scrollToId("contact");
}

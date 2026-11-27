/** Match Salla's landing-page buy button for the checkout CTA link. */
export function handleFastCheckoutClick(event: MouseEvent, href: string): void {
  if (
    href !== "#fast-checkout" ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    document.getElementById("fast-checkout")
  ) {
    return;
  }

  const checkout = document.querySelector<HTMLElement>(".s-block--fast-checkout");
  if (
    checkout &&
    window.innerWidth >= 1024 &&
    checkout.dataset.layout !== "side-drawer"
  ) {
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    checkout.scrollIntoView({
      block: "center",
      behavior: reduce ? "auto" : "smooth",
    });
    return;
  }

  // Salla mounts the options drawer even when the checkout section is absent.
  if (!checkout && !document.getElementById("options-drawer-title")) return;
  event.preventDefault();
  window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
}

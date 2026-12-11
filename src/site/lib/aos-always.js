// Use layout coordinates, never animated bounding boxes. Observing a translated
// element can repeatedly toggle its animation at the viewport boundary.

const RE_ARM_WINDOW = 250;

export function isAosInView(top, height, viewportHeight, placement = "top-bottom") {
  const trigger = placement === "center-bottom" ? top + height / 2 : top;
  return top + height > 0 && trigger < viewportHeight;
}

function layoutTop(element) {
  let top = 0;
  let current = element;
  while (current) {
    top += current.offsetTop;
    current = current.offsetParent;
  }
  return top;
}

export function enableRepeatingAos(root = document) {
  if (typeof window === "undefined") {
    return () => {};
  }

  let frame = 0;
  let until = 0;

  const apply = () => {
    frame = 0;
    root.querySelectorAll("[data-aos], [data-scroll-entry]").forEach((element) => {
      const top = layoutTop(element) - window.scrollY;
      const inView = isAosInView(
        top, element.offsetHeight, window.innerHeight,
        element.getAttribute("data-aos-anchor-placement") || "top-bottom",
      );
      element.classList.toggle("aos-animate", inView);
    });
    if (Date.now() < until) frame = requestAnimationFrame(apply);
  };

  const request = () => {
    until = Date.now() + RE_ARM_WINDOW;
    if (!frame) frame = requestAnimationFrame(apply);
  };

  const onScroll = () => request();
  const observer = new MutationObserver(request);
  observer.observe(root, { childList: true, subtree: true });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", request);
  request();

  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", request);
    if (frame) cancelAnimationFrame(frame);
  };
}

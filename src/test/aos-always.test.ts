import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { enableRepeatingAos, isAosInView } from "../site/lib/aos-always.js";

let frames: FrameRequestCallback[] = [];

const flushFrames = () => {
  const queued = frames.splice(0, frames.length);
  queued.forEach((callback) => callback(0));
};

beforeEach(() => {
  frames = [];
  vi.stubGlobal("scrollY", 0);
  vi.stubGlobal("innerHeight", 455);
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    frames.push(callback);
    return frames.length;
  });
  vi.stubGlobal("cancelAnimationFrame", () => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("repeating AOS animations", () => {
  it("triggers top-bottom when the top reaches the viewport bottom", () => {
    expect(isAosInView(454, 160, 455, "top-bottom")).toBe(true);
    expect(isAosInView(456, 160, 455, "top-bottom")).toBe(false);
  });

  it("triggers center-bottom only when the card center enters the viewport", () => {
    expect(isAosInView(374, 160, 455, "center-bottom")).toBe(true);
    expect(isAosInView(376, 160, 455, "center-bottom")).toBe(false);
  });

  it("re-arms above the viewport and replays when returning from below", () => {
    expect(isAosInView(-161, 160, 455, "center-bottom")).toBe(false);
    expect(isAosInView(-100, 160, 455, "center-bottom")).toBe(true);
  });

  it.each(["data-aos", "data-scroll-entry"])("re-arms %s every time it enters and leaves the viewport", (attribute) => {
    const a = document.createElement("div");
    a.setAttribute(attribute, "fade-up");
    Object.defineProperties(a, { offsetTop: { value: 400 }, offsetHeight: { value: 160 } });
    document.body.append(a);

    const stop = enableRepeatingAos();
    flushFrames();
    expect(a.classList.contains("aos-animate")).toBe(true);
    vi.stubGlobal("scrollY", 600);
    window.dispatchEvent(new Event("scroll"));
    flushFrames();
    expect(a.classList.contains("aos-animate")).toBe(false);

    vi.stubGlobal("scrollY", 300);
    window.dispatchEvent(new Event("scroll"));
    flushFrames();
    expect(a.classList.contains("aos-animate")).toBe(true);

    stop();
  });

  it("does not use translated bounds that can cause animation flickering", () => {
    const element = document.createElement("div");
    element.setAttribute("data-aos", "fade-up");
    Object.defineProperties(element, { offsetTop: { value: 400 }, offsetHeight: { value: 160 } });
    const bounds = vi.spyOn(element, "getBoundingClientRect");
    document.body.append(element);
    const stop = enableRepeatingAos();
    flushFrames();
    flushFrames();
    expect(bounds).not.toHaveBeenCalled();
    expect(element.classList.contains("aos-animate")).toBe(true);
    stop();
  });
});

import { useEffect, useRef, useState } from "react";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* IntersectionObserver reveal, the React equivalent of [data-reveal] */
export function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reduced() || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return [ref, inView];
}

export function Reveal({ as: Tag = "div", variant = "up", i = 0, className = "", children, ...rest }) {
  const [ref, inView] = useInView();
  const modifier = variant === "fade" ? "reveal-fade" : variant === "scale" ? "reveal-scale" : "";
  return (
    <Tag
      ref={ref}
      style={{ "--i": i }}
      className={`reveal ${modifier} ${inView ? "is-in" : ""} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function MaskReveal({ as: Tag = "figure", i = 0, className = "", children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} style={{ "--i": i }} className={`mask ${inView ? "is-in" : ""} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

/* magnetic pointer pull on primary actions */
export function Magnetic({ strength = 8, className = "", children, ...rest }) {
  const ref = useRef(null);

  function onMove(event) {
    if (reduced() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    ref.current.style.transform = `translate(${(x * strength).toFixed(2)}px, ${(y * strength).toFixed(2)}px)`;
  }

  function onLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <span ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`inline-flex ${className}`} {...rest}>
      {children}
    </span>
  );
}

/* slow drift for a single layer, disabled for reduced motion */
export function Parallax({ factor = 0.1, className = "", children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced()) return;
    let ticking = false;

    function frame() {
      ticking = false;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -200 || rect.top > vh + 200) return;
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      node.style.transform = `translate3d(0, ${(progress * factor * -100).toFixed(2)}px, 0)`;
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(frame);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    frame();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [factor]);

  return (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  );
}

export function useScrolled(offset = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return scrolled;
}

/* pointer-reactive media: moves the image inside its frame with the cursor */
export function Reactive({ className = "", children, ...rest }) {
  const ref = useRef(null);

  function onMove(event) {
    if (reduced() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    ref.current.style.setProperty("--my", ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  }
  function onLeave() {
    if (!ref.current) return;
    ref.current.style.setProperty("--mx", 0);
    ref.current.style.setProperty("--my", 0);
  }

  return (
    <div ref={ref} data-reactive onPointerMove={onMove} onPointerLeave={onLeave} className={className} {...rest}>
      {children}
    </div>
  );
}

/* scroll-linked reading progress, drawn in the accent colour */
export function Progress() {
  const ref = useRef(null);
  useEffect(() => {
    const bar = ref.current;
    if (!bar || reduced()) return;
    const update = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      bar.style.transform = `scaleX(${max > 0 ? el.scrollTop / max : 0})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div ref={ref} className="progress" aria-hidden="true" />;
}

/* pointer layer: tilt on cards, spotlight on sections. Runs once after mount. */
export function usePointerLayer() {
  useEffect(() => {
    if (reduced() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const cleanups = [];
    document.querySelectorAll("[data-tilt]").forEach((el) => {
      const max = 6;
      const move = (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", (x * max * 2).toFixed(2) + "deg");
        el.style.setProperty("--rx", (-y * max * 2).toFixed(2) + "deg");
      };
      const reset = () => {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", reset);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", reset);
      });
    });
    document.querySelectorAll("[data-spotlight]").forEach((el) => {
      const move = (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--sx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
        el.style.setProperty("--sy", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
      };
      el.addEventListener("pointermove", move);
      cleanups.push(() => el.removeEventListener("pointermove", move));
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);
}

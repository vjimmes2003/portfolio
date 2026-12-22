import { useEffect, useRef } from "react";

/** Progressive enhancement: content starts visible even without the observer. */
export default function RevealSection({ children, className = "", ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window.IntersectionObserver !== "function" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.dataset.revealed = "true";
      observer.disconnect();
    }, { threshold: 0.02, rootMargin: "0px 0px -24px 0px" });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <section ref={ref} className={`pv-reveal ${className}`} {...props}>{children}</section>;
}

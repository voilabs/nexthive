import { useEffect, useRef } from "react";

/*
 * Adds `is-in` once the element scrolls into view, which drives the
 * `.nh-reveal` / `.nh-roll` transitions in globals.css. Renders immediately
 * visible when IntersectionObserver is unavailable.
 */
export function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  variant = "nh-reveal",
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      node.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${variant} ${className}`}
      style={{ "--nh-delay": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

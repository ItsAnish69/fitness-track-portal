import { useEffect, useRef, useState } from "react";

export function useInViewAnimation<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          // Once it fires, we can disconnect to stop observing since it "fires once"
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  return { ref, isInView };
}

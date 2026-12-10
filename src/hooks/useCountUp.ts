import { useEffect, useState, useRef } from "react";

export function useCountUp(target: number, duration: number = 1500, startTrigger: boolean = false) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!startTrigger || hasAnimated.current) return;

    hasAnimated.current = true;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function - ease-out quad
      const easedProgress = progress * (2 - progress);
      
      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [target, duration, startTrigger]);

  return count;
}

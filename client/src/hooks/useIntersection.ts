import { useEffect, useState, useRef, RefObject } from 'react';

export const useIntersection = (
  ref: RefObject<Element>,
  options: IntersectionObserverInit = { threshold: 0.5 }
) => {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, options);

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [ref, options.threshold, options.rootMargin]);

  return isIntersecting;
};

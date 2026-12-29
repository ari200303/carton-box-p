import { useEffect, useRef, useState } from 'react';

// True once the element has scrolled into view.
export default function useReveal() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setSeen(true); watch.disconnect(); } }, { threshold: 0.15 });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, []);
  return [ref, seen];
}

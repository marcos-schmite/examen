import { useCallback, useEffect, useRef, useState } from 'react';

export function useToast(duration = 2800) {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  const showToast = useCallback(
    (text, opts = {}) => {
      const id = Date.now() + Math.random();
      setToast({ id, text, ...opts });
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setToast((t) => (t && t.id === id ? null : t)), duration);
    },
    [duration],
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  return { toast, showToast };
}

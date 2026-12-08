import { useCallback, useEffect, useState } from "react";

const KEY = "itm-roadmap-reviewed-v1";

/** ذخیره وضعیت «مرور شد» هر درس در localStorage */
export function useProgress() {
  const [reviewed, setReviewed] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return new Set<string>(raw ? (JSON.parse(raw) as string[]) : []);
    } catch {
      return new Set<string>();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify([...reviewed]));
    } catch {
      /* ignore */
    }
  }, [reviewed]);

  const toggle = useCallback((id: string) => {
    setReviewed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const reset = useCallback(() => setReviewed(new Set()), []);

  return { reviewed, toggle, reset };
}

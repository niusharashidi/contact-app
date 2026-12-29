import { useCallback, useEffect, useState } from "react";

// پیام موقت که بعد از چند ثانیه خودش بسته می‌شود
export default function useToast(duration = 3000) {
  const [message, setMessage] = useState(null);
  const dismiss = useCallback(() => setMessage(null), []);

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(dismiss, duration);
    return () => clearTimeout(t);
  }, [message, duration, dismiss]);

  return { message, notify: setMessage, dismiss };
}

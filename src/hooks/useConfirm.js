import { useCallback, useState } from "react";

// ask({ text, confirmLabel, danger, onConfirm }) مدال تأیید را باز می‌کند؛ با تأیید، مدال بسته و onConfirm اجرا می‌شود.
export default function useConfirm() {
  const [config, setConfig] = useState(null);
  const close = useCallback(() => setConfig(null), []);
  const ask = useCallback(
    ({ onConfirm, ...rest }) =>
      setConfig({
        ...rest,
        onConfirm: () => {
          setConfig(null);
          onConfirm();
        },
      }),
    [],
  );
  return { modalProps: config, ask, close };
}

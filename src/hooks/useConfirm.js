import { useCallback, useState } from "react";

// ask({ text, confirmLabel, danger, onConfirm }) opens the modal; onConfirm closes it automatically.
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

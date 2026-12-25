import { useEffect, useState } from 'react';

export default function Counter({ value, start }) {
  const [count, setCount] = useState(0);
  const running = start && count < value;

  useEffect(() => {
    if (!running) return undefined;
    const step = Math.max(1, Math.ceil(value / 50));
    const timer = setInterval(() => setCount((c) => Math.min(value, c + step)), 30);
    return () => clearInterval(timer);
  }, [running, value]);

  return (
    <b>
      {count}
      {count > 0 && value >= 50 ? '+' : ''}
    </b>
  );
}

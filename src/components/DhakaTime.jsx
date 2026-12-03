import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function DhakaTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const formatted = now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Dhaka',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        });
        setTime(formatted);
      } catch {
        setTime('UTC+6');
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <div className="inline-flex items-center gap-1.5 font-mono text-[11px] theme-text-muted">
      <Clock size={12} className="theme-text-accent" />
      <span>BD {time}</span>
    </div>
  );
}

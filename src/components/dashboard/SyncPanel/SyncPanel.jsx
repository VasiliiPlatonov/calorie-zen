import { useState, useEffect } from 'react';
import './SyncPanel.css';

export default function SyncPanel({ onBack }) {
  const [count, setCount] = useState(0);
  const [mode, setMode] = useState('focus');

  useEffect(() => {
    const originalTitle = document.title;
    document.title = `🔘 ${mode === 'focus' ? 'Фокус' : 'Перерыв'} | calorie-zen`;
    return () => { document.title = originalTitle; };
  }, [mode]);

  return (
    <section className="sync-panel">
      <div className="sync-panel__header">
        <span className={`badge ${mode}`}>{mode === 'focus' ? '🎯 Фокус' : '☕ Перерыв'}</span>
        <h3>Счётчик кликов: {count}</h3>
      </div>
      <div className="sync-panel__controls">
        <button className="sync-button" type="button" onClick={() => setCount(value => value + 1)}>+1</button>
        <button className="sync-button sync-button--alt" type="button" onClick={() => setMode(value => value === 'focus' ? 'break' : 'focus')}>Сменить режим</button>
      </div>
      <button className="sync-button sync-button--back" type="button" onClick={onBack}>← Вернуться к продуктам</button>
    </section>
  );
}

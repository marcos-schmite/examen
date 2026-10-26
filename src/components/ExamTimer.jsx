import React, { useEffect, useRef, useState } from 'react';
import { Timer, Pause, Play, RotateCcw } from 'lucide-react';

const pad = (n) => String(n).padStart(2, '0');

// Cronómetro regresivo (por defecto 30 min, lo que dura cada carta en el examen).
export default function ExamTimer({ minutes = 30, onFinish }) {
  const total = minutes * 60;
  const [remaining, setRemaining] = useState(total);
  const [running, setRunning] = useState(false);
  const endAtRef = useRef(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    if (!running) return undefined;
    const tick = () => {
      const left = Math.max(0, Math.ceil((endAtRef.current - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) setRunning(false);
    };
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (remaining === 0 && !finishedRef.current) {
      finishedRef.current = true;
      onFinish?.();
    }
    if (remaining > 0) finishedRef.current = false;
  }, [remaining, onFinish]);

  const toggle = () => {
    if (running) {
      setRunning(false);
      return;
    }
    const base = remaining === 0 ? total : remaining;
    endAtRef.current = Date.now() + base * 1000;
    setRemaining(base);
    setRunning(true);
  };

  const reset = () => {
    setRunning(false);
    setRemaining(total);
  };

  const idle = !running && remaining === total;
  const done = remaining === 0;
  const mm = Math.floor(remaining / 60);
  const ss = remaining % 60;

  return (
    <div className={`timer${running ? ' is-running' : ''}${done ? ' is-done' : ''}${idle ? ' is-idle' : ''}`}>
      <button
        type="button"
        className="timer__main"
        onClick={toggle}
        aria-label={running ? 'Pausar cronómetro' : `Iniciar cronómetro de ${minutes} minutos`}
        title={`Cronómetro de ${minutes} minutos`}
      >
        {idle ? <Timer size={16} /> : running ? <Pause size={14} /> : <Play size={14} />}
        <span className="timer__time">{idle ? `${minutes}′` : `${pad(mm)}:${pad(ss)}`}</span>
      </button>
      {!idle && (
        <button type="button" className="timer__reset" onClick={reset} aria-label="Reiniciar cronómetro">
          <RotateCcw size={12} />
        </button>
      )}
    </div>
  );
}

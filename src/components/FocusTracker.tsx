import { useState, useEffect } from "react";
import type { Session } from "../types/Session";

export default function FocusTracker() {
  // Store task input
  const [task, setTask] = useState<string>("");

  // Store timer seconds
  const [seconds, setSeconds] = useState<number>(0);

  // Track if session is running
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Store completed sessions
  const [sessions, setSessions] = useState<Session[]>([]);

  // Timer logic using useEffect
  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null;

    if (isRunning) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    // Cleanup to prevent memory leaks
    return () => {
      if (timer !== null) {
        clearInterval(timer);
      }
    };
  }, [isRunning]);

  // Start session
  const startSession = () => {
    if (!task) return;
    setIsRunning(true);
  };

  // Stop session
  const stopSession = () => {
    setIsRunning(false);

    const newSession: Session = {
      task: task,
      duration: seconds,
    };

    setSessions((prev) => [...prev, newSession]);

    // Reset values
    setTask("");
    setSeconds(0);
  };

  return (
    <div>
      <h2>Focus Tracker</h2>

      {/* Input for task */}
      <input
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      {/* Buttons */}
      <div>
        <button onClick={startSession}>Start</button>
        <button onClick={stopSession}>Stop</button>
      </div>

      {/* Timer display */}
      <h3>Timer: {seconds}s</h3>

      {/* Session list */}
      <h3>Completed Sessions:</h3>
      <ul>
        {sessions.map((session, index) => (
          <li key={index}>
            {session.task} - {session.duration}s
          </li>
        ))}
      </ul>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(id);
    }, [isRunning]);

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return (
        <section className="flex flex-col items-start gap-10 font-serif">
            <h1 className="text-7xl font-bold">Timer</h1>
            <p className="text-4xl" role="timer" aria-live="off">
                {minutes} mins {remainingSeconds} secs
            </p>
            <div className="flex gap-2">
                <button
                    onClick={() => setIsRunning(true)}
                    disabled={isRunning}
                    className="rounded-md bg-green-500 px-4 py-2 text-white hover:bg-green-600 transition-colors duration-300"
                >
                    Start
                </button>
                <button
                    onClick={() => setIsRunning(false)}
                    disabled={!isRunning}
                    className="rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600 transition-colors duration-300"
                > Stop
                </button>
                <button
                    onClick={() => {
                        setIsRunning(false);
                        setSeconds(0);
                    }}
                    className="rounded-md bg-gray-500 px-4 py-2 text-white hover:bg-gray-600 transition-colors duration-300"
                > Reset
                </button>
            </div>
        </section>
    );
}

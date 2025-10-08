import { useEffect, useState } from "react";

export default function TimerCard() {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let intervalId: number | undefined;

        if (isRunning) {
            intervalId = setInterval(() => {
                setTime((prev) => prev + 1);
            }, 1000);
        }

        return () => clearInterval(intervalId);
    }, [isRunning]);

    const handleStart = () => setIsRunning(true);
    const handlePause = () => setIsRunning(false);
    const handleReset = () => {
        setIsRunning(false);
        setTime(0);
    };

    return (
        <div className="timer-card-container card">
            <p className="timer-display text-xl font-mono">{time}</p>

            <div className="buttons-container flex gap-2 mt-2">
                <button
                    onClick={handleStart}
                    className="button-play bg-green-500 text-white px-3 py-1 rounded"
                >
                    Play
                </button>
                <button
                    onClick={handlePause}
                    className="button-pause bg-yellow-500 text-white px-3 py-1 rounded"
                >
                    Pause
                </button>
                <button
                    onClick={handleReset}
                    className="button-reset bg-red-500 text-white px-3 py-1 rounded"
                >
                    Reset
                </button>
            </div>
        </div>
    );
}

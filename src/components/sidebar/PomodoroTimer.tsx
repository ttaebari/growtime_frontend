import { usePomodoro } from "@/hooks/usePomodoro";

const modes = [
    { id: "focus", label: "집중" },
    { id: "shortBreak", label: "짧은 휴식" },
    { id: "longBreak", label: "긴 휴식" },
] as const;

export default function PomodoroTimer() {
    const { mode, timeLeft, isRunning, progress, formatTime, switchMode, toggleTimer, resetTimer } = usePomodoro();

    return (
        <div className="timer">
            <div className="segment-control" role="group" aria-label="타이머 모드">
                {modes.map(({ id, label }) => (
                    <button key={id} aria-pressed={mode === id} onClick={() => switchMode(id)}>
                        {label}
                    </button>
                ))}
            </div>
            <div className="timer-dial">
                <svg viewBox="0 0 160 160" aria-hidden="true">
                    <circle className="dial-track" cx="80" cy="80" r="74" />
                    <circle
                        className="dial-progress"
                        cx="80"
                        cy="80"
                        r="74"
                        pathLength="100"
                        strokeDasharray="100"
                        strokeDashoffset={100 * (1 - progress)}
                    />
                </svg>
                <div>
                    <strong>{formatTime(timeLeft)}</strong>
                    <span>{isRunning ? "진행 중" : "대기 중"}</span>
                </div>
            </div>
            <div className="timer-actions">
                <button className="button primary" onClick={toggleTimer}>
                    {isRunning ? "일시 정지" : "시작"}
                </button>
                <button className="button" onClick={resetTimer}>
                    초기화
                </button>
            </div>
        </div>
    );
}

import PomodoroTimer from "./PomodoroTimer";

export default function RightSidebar() {
    return (
        <section className="surface panel-padding">
            <h2 className="section-title">집중 타이머</h2>
            <PomodoroTimer />
        </section>
    );
}

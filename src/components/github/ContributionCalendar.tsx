import type { GitHubContributions } from "@/types/github/types";

interface Props {
    contributions: GitHubContributions | null;
    isLoading?: boolean;
}

export default function ContributionCalendar({ contributions, isLoading }: Props) {
    if (isLoading)
        return (
            <p className="panel-message" role="status">
                활동을 불러오는 중…
            </p>
        );
    if (!contributions) return null;

    return (
        <div className="activity-calendar">
            <div className="calendar-scroll">
                <div className="calendar-labels" aria-hidden="true">
                    <span>월</span>
                    <span>수</span>
                    <span>금</span>
                </div>
                <div className="calendar-weeks">
                    {contributions.weeks.map((week) => (
                        <div key={week.days[0].date} className="calendar-week">
                            {week.days.map((day) => (
                                <span
                                    key={day.date}
                                    className="activity-cell"
                                    data-level={day.level}
                                    title={`${day.date} · 기여 ${day.count}건`}
                                    role="img"
                                    aria-label={`${day.date}, 기여 ${day.count}건`}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            <div className="activity-legend" aria-label="기여도 범례">
                적음{" "}
                {[0, 1, 2, 3, 4].map((level) => (
                    <span className="activity-cell" data-level={level} key={level} />
                ))}{" "}
                많음
            </div>
        </div>
    );
}

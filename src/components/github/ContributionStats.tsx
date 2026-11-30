import type { ContributionStats as Stats } from "@/types/github/types";

export default function ContributionStats({ stats }: { stats: Stats | null }) {
    if (!stats) return null;
    return (
        <dl className="activity-stats">
            <div>
                <dt>총 기여</dt>
                <dd>
                    {stats.totalCommits}
                    <small>건</small>
                </dd>
            </div>
            <div>
                <dt>연속 활동</dt>
                <dd>
                    {stats.currentStreak}
                    <small>일</small>
                </dd>
                <p>최장 {stats.longestStreak}일</p>
            </div>
            <div>
                <dt>일평균 기여</dt>
                <dd>
                    {stats.averagePerDay}
                    <small>건</small>
                </dd>
            </div>
            <div>
                <dt>활동이 많은 요일</dt>
                <dd>
                    {stats.mostActiveDay}
                    <small>요일</small>
                </dd>
            </div>
        </dl>
    );
}

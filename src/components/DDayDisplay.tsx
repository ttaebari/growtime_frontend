import type { DDayInfo } from "@/types/user/types";

function formatDate(date: string) {
    return new Date(date + "T00:00:00").toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

export default function DDayDisplay({ dDayInfo }: { dDayInfo: DDayInfo }) {
    const { ddayCount, entryDate, dischargeDate, serviceDays, totalServiceDays, progressPercentage } = dDayInfo;
    const count = ddayCount === 0 ? "D-Day" : ddayCount > 0 ? `D−${ddayCount}` : `D+${Math.abs(ddayCount)}`;

    return (
        <section className="surface service-summary">
            <div className="panel-padding">
                <h2 className="section-title">복무 현황</h2>
                <div className="countdown">
                    <strong>{count}</strong>
                    <span>
                        {ddayCount === 0 ? "오늘 제대" : ddayCount > 0 ? "제대까지 남은 일수" : "제대 후 경과일"}
                    </span>
                </div>
                <div className="progress-caption">
                    <label htmlFor="service-progress">복무 진행률</label>
                    <strong>{progressPercentage.toFixed(1)}%</strong>
                </div>
                <progress id="service-progress" max={100} value={progressPercentage} />
                <div className="service-dates">
                    <span>
                        입영 <time dateTime={entryDate}>{formatDate(entryDate)}</time>
                    </span>
                    <span>
                        제대 <time dateTime={dischargeDate}>{formatDate(dischargeDate)}</time>
                    </span>
                </div>
            </div>
            <dl className="service-stats">
                {[
                    ["복무 경과일", serviceDays],
                    ["전체 복무일", totalServiceDays],
                    ["남은 복무일", Math.max(0, totalServiceDays - serviceDays)],
                ].map(([label, value]) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>
                            {value}
                            <small>일</small>
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}

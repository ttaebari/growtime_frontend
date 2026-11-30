import React, { useState } from "react";

interface ServiceDateFormProps {
    onSubmit: (entryDate: string, dischargeDate: string) => void;
    isLoading?: boolean;
}

const ServiceDateForm: React.FC<ServiceDateFormProps> = ({ onSubmit, isLoading = false }) => {
    const [entryDate, setEntryDate] = useState("");
    const [dischargeDate, setDischargeDate] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!entryDate || !dischargeDate) {
            setError("입영일과 제대일을 모두 입력해주세요.");
            return;
        }

        const entry = new Date(entryDate);
        const discharge = new Date(dischargeDate);
        const today = new Date();

        if (entry >= discharge) {
            setError("제대일은 입영일보다 늦어야 합니다.");
            return;
        }

        if (discharge < today) {
            setError("제대일은 오늘 이후여야 합니다.");
            return;
        }

        onSubmit(entryDate, dischargeDate);
    };

    return (
        <section className="surface panel-padding">
            <h2 className="section-title">복무 정보 설정</h2>
            <p className="section-description">
                입영일과 제대일을 입력하면 남은 복무일과 진행률을 확인할 수 있습니다.
            </p>
            <form onSubmit={handleSubmit} className="service-form">
                <div className="field-pair">
                    <label>
                        입영일
                        <input
                            className="field"
                            type="date"
                            value={entryDate}
                            onChange={(e) => setEntryDate(e.target.value)}
                            required
                        />
                    </label>
                    <label>
                        제대일
                        <input
                            className="field"
                            type="date"
                            value={dischargeDate}
                            onChange={(e) => setDischargeDate(e.target.value)}
                            required
                        />
                    </label>
                </div>
                {error && (
                    <p className="notice" role="alert">
                        {error}
                    </p>
                )}
                <button className="button primary" type="submit" disabled={isLoading}>
                    {isLoading ? "저장 중..." : "복무 정보 저장"}
                </button>
            </form>
        </section>
    );
};

export default ServiceDateForm;

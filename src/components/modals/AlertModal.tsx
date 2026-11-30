import { FC, useEffect } from "react";
import { useAlertStore } from "@/store/alertStore";

const AlertModal: FC = () => {
    const { isOpen, type, title, message, closeAlert } = useAlertStore();

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const labels = { info: "안내", warn: "주의", error: "오류" };

    return (
        <div className="modal-overlay">
            <div
                className="surface modal-panel"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="alert-title"
                aria-describedby="alert-message"
            >
                <h2 id="alert-title">{title || labels[type]}</h2>
                <p id="alert-message">{message}</p>
                <div className="modal-actions">
                    <button className="button primary" onClick={closeAlert} autoFocus>
                        확인
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AlertModal;

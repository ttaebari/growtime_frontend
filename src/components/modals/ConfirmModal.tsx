import { FC, useEffect, useRef } from "react";
import { useConfirmStore } from "@/store/confirmStore";

const ConfirmModal: FC = () => {
    const { isOpen, title, message, onConfirm, onCancel, closeConfirm } = useConfirmStore();
    const modalRef = useRef<HTMLDivElement>(null);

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

    const handleConfirm = () => {
        if (onConfirm) onConfirm();
        closeConfirm();
    };

    const handleCancel = () => {
        if (onCancel) onCancel();
        closeConfirm();
    };

    return (
        <div className="modal-overlay">
            <div
                ref={modalRef}
                className="surface modal-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirm-title"
                aria-describedby="confirm-message"
            >
                <h2 id="confirm-title">{title}</h2>
                <p id="confirm-message">{message}</p>
                <div className="modal-actions">
                    <button className="button" onClick={handleCancel} autoFocus>
                        취소
                    </button>
                    <button className="button primary" onClick={handleConfirm}>
                        확인
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;

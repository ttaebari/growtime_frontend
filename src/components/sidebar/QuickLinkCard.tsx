import { FC } from "react";
import { QuickLink } from "@/types/quicklink/types";
import { useConfirmStore } from "@/store/confirmStore";

interface Props {
    link: QuickLink;
    onDelete: (id: number) => void;
}

const QuickLinkCard: FC<Props> = ({ link, onDelete }) => {
    const { openConfirm } = useConfirmStore();

    return (
        <div className="link-row">
            <a href={link.url} target="_blank" rel="noopener noreferrer">
                <span className="site-icon" aria-hidden="true">
                    <span>↗</span>
                    {link.faviconUrl && (
                        <img
                            src={link.faviconUrl}
                            alt=""
                            onError={(e) => {
                                e.currentTarget.hidden = true;
                            }}
                        />
                    )}
                </span>
                <span className="link-label">
                    <strong>{link.title}</strong>
                    <small>{new URL(link.url).hostname}</small>
                </span>
            </a>
            <button
                className="icon-button"
                aria-label={`${link.title} 삭제`}
                onClick={() => openConfirm("링크 삭제", "이 링크를 삭제하시겠습니까?", () => onDelete(link.id))}
            >
                <span aria-hidden="true">×</span>
            </button>
        </div>
    );
};

export default QuickLinkCard;

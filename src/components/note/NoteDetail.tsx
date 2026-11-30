import { FC } from "react";
import { Note, DEVELOP_TYPE_LABELS } from "@/types/note/types";

type NoteDetailProps = {
    note: Note;
    onEdit: () => void;
};

const NoteDetail: FC<NoteDetailProps> = ({ note, onEdit }) => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        if (date.toString() === "Invalid Date") {
            return "-";
        }
        return date.toLocaleDateString("ko-KR", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <article className="note-article">
            <header>
                <div className="section-heading">
                    <span className="tag">{DEVELOP_TYPE_LABELS[note.developType]}</span>
                    <button onClick={onEdit} className="button small">
                        수정
                    </button>
                </div>
                <h2>{note.title}</h2>
                <div className="note-metadata">
                    <span>
                        작성 <time dateTime={note.createdAt}>{formatDate(note.createdAt)}</time>
                    </span>
                    {note.updatedAt && note.updatedAt !== note.createdAt && (
                        <span>
                            수정 <time dateTime={note.updatedAt}>{formatDate(note.updatedAt)}</time>
                        </span>
                    )}
                </div>
            </header>
            <p className="note-body">{note.content}</p>
        </article>
    );
};

export default NoteDetail;

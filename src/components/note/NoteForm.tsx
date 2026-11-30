import { FC } from "react";
import { DevelopType, DEVELOP_TYPE_LABELS } from "@/types/note/types";

type NoteFormProps = {
    isCreating: boolean;
    title: string;
    content: string;
    developType: DevelopType;
    isSaving: boolean;
    saveError: string | null;
    onTitleChange: (value: string) => void;
    onContentChange: (value: string) => void;
    onDevelopTypeChange: (value: DevelopType) => void;
    onCancel: () => void;
    onSubmit: (event: React.FormEvent) => void;
};

const NoteForm: FC<NoteFormProps> = ({
    isCreating,
    title,
    content,
    developType,
    isSaving,
    saveError,
    onTitleChange,
    onContentChange,
    onDevelopTypeChange,
    onCancel,
    onSubmit,
}) => (
    <div className="note-editor">
        <header className="section-heading">
            <h2>{isCreating ? "새 회고 작성" : "회고 수정"}</h2>
            <button className="icon-button" aria-label="작성 닫기" onClick={onCancel}>
                ×
            </button>
        </header>
        {saveError && (
            <p className="notice" role="alert">
                {saveError}
            </p>
        )}
        <form onSubmit={onSubmit}>
            <div className="editor-fields">
                <label>
                    제목
                    <input
                        className="field"
                        value={title}
                        onChange={(event) => onTitleChange(event.target.value)}
                        placeholder="회고 제목"
                        required
                    />
                </label>
                <label>
                    개발 분야
                    <select
                        className="field"
                        value={developType}
                        onChange={(event) => onDevelopTypeChange(event.target.value as DevelopType)}
                    >
                        {Object.values(DevelopType).map((type) => (
                            <option key={type} value={type}>
                                {DEVELOP_TYPE_LABELS[type]}
                            </option>
                        ))}
                    </select>
                </label>
            </div>
            <label className="editor-content">
                내용
                <textarea
                    className="field"
                    value={content}
                    onChange={(event) => onContentChange(event.target.value)}
                    placeholder="오늘의 개발 경험을 기록하세요."
                    required
                />
            </label>
            <div className="editor-actions">
                <button className="button" type="button" onClick={onCancel}>
                    취소
                </button>
                <button
                    className="button primary"
                    type="submit"
                    disabled={isSaving || !title.trim() || !content.trim()}
                >
                    {isSaving ? "저장 중..." : "저장하기"}
                </button>
            </div>
        </form>
    </div>
);

export default NoteForm;

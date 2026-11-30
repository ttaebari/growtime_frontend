import { FC } from "react";
import { Note, DevelopType, DEVELOP_TYPE_LABELS } from "@/types/note/types";

type NoteListPanelProps = {
    notes: Note[];
    loading: boolean;
    error: string | null;
    selectedNoteId: number | null;
    searchKeyword: string;
    selectedFilter: DevelopType | "ALL";
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    onSearchKeywordChange: (value: string) => void;
    onSearch: (keyword: string) => void;
    onFilterChange: (filter: DevelopType | "ALL") => void;
    onRetry: () => void;
    onSelectNote: (note: Note) => void;
    onNewNote: () => void;
};

const NoteListPanel: FC<NoteListPanelProps> = ({
    notes,
    loading,
    error,
    selectedNoteId,
    searchKeyword,
    selectedFilter,
    page,
    totalPages,
    onPageChange,
    onSearchKeywordChange,
    onSearch,
    onFilterChange,
    onRetry,
    onSelectNote,
    onNewNote,
}) => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("ko-KR", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const getContentPreview = (content: string) => {
        return content.length > 50 ? `${content.substring(0, 50)}...` : content;
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        onSearch(searchKeyword);
    };

    return (
        <section className="surface note-list-panel">
            <div className="list-controls">
                <div className="section-heading">
                    <h2>회고 목록</h2>
                    <select
                        aria-label="개발 분야 필터"
                        className="field small-field"
                        value={selectedFilter}
                        onChange={(e) => onFilterChange(e.target.value as DevelopType | "ALL")}
                    >
                        <option value="ALL">전체 분야</option>
                        {Object.values(DevelopType).map((type) => (
                            <option key={type} value={type}>
                                {DEVELOP_TYPE_LABELS[type]}
                            </option>
                        ))}
                    </select>
                </div>
                <form onSubmit={handleSubmit} className="search-form" role="search">
                    <input
                        type="search"
                        aria-label="회고 검색"
                        placeholder="회고 검색"
                        value={searchKeyword}
                        onChange={(event) => onSearchKeywordChange(event.target.value)}
                        className="field"
                    />
                    <button className="button" type="submit">
                        검색
                    </button>
                </form>
            </div>
            <div className="note-list">
                {loading ? (
                    <p className="panel-message" role="status">
                        회고를 불러오는 중…
                    </p>
                ) : error ? (
                    <div className="list-message">
                        <p role="alert">{error}</p>
                        <button className="button" onClick={onRetry}>
                            다시 시도
                        </button>
                    </div>
                ) : notes.length === 0 ? (
                    <div className="list-message">
                        <p>표시할 회고가 없습니다.</p>
                        <button className="button" onClick={onNewNote}>
                            회고 작성
                        </button>
                    </div>
                ) : (
                    notes.map((note) => (
                        <button
                            className="note-row"
                            key={note.id}
                            onClick={() => onSelectNote(note)}
                            aria-pressed={selectedNoteId === note.id}
                        >
                            <span className="tag">{DEVELOP_TYPE_LABELS[note.developType]}</span>
                            <strong>{note.title}</strong>
                            <span className="note-preview">{getContentPreview(note.content)}</span>
                            <time dateTime={note.createdAt}>{formatDate(note.createdAt)}</time>
                        </button>
                    ))
                )}
            </div>
            {!error && totalPages > 1 && (
                <nav className="note-pagination" aria-label="회고 페이지">
                    <button className="button" disabled={loading || page === 0} onClick={() => onPageChange(page - 1)}>
                        이전
                    </button>
                    <span aria-live="polite">{page + 1} / {totalPages}</span>
                    <button className="button" disabled={loading || page + 1 >= totalPages} onClick={() => onPageChange(page + 1)}>
                        다음
                    </button>
                </nav>
            )}
        </section>
    );
};

export default NoteListPanel;

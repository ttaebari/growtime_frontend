interface Props {
    onBack: () => void;
    onNewNote: () => void;
}

export default function NotePageHeader({ onBack, onNewNote }: Props) {
    return (
        <header className="page-heading journal-heading">
            <div>
                <button onClick={onBack} className="back-link">
                    ← 뒤로가기
                </button>
                <h1>개발 회고</h1>
            </div>
            <button onClick={onNewNote} className="button primary">
                + 새 회고 작성
            </button>
        </header>
    );
}

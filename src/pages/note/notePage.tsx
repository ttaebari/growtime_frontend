import "./journal.css";
import { useState, useEffect, FC } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { NoteService } from "@/services/noteService";
import { AuthService } from "@/services/authService";
import { Note, DevelopType } from "@/types/note/types";
import NotePageHeader from "@/components/note/NotePageHeader";
import NoteListPanel from "@/components/note/NoteListPanel";
import NoteForm from "@/components/note/NoteForm";
import NoteDetail from "@/components/note/NoteDetail";
import NotePlaceholder from "@/components/note/NotePlaceholder";

interface NotePageProps {
    githubId?: string;
    selectedNote?: Note | null;
    onSave?: () => void;
    onCancel?: () => void;
}

const NotePage: FC<NotePageProps> = ({ githubId, selectedNote: initialNote, onSave, onCancel }) => {
    const navigate = useNavigate();

    const [notes, setNotes] = useState<Note[]>([]);
    const [loadingNotes, setLoadingNotes] = useState(true);
    const [notesError, setNotesError] = useState<string | null>(null);
    const [searchKeyword, setSearchKeyword] = useState("");
    const [query, setQuery] = useState({ page: 0, keyword: "", developType: "ALL" as DevelopType | "ALL" });
    const [totalPages, setTotalPages] = useState(0);

    const [selectedNote, setSelectedNote] = useState<Note | null>(initialNote || null);
    const [isEditing, setIsEditing] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);

    const [developType, setDevelopType] = useState<DevelopType>(DevelopType.FRONTEND);

    const currentGitHubId = githubId || AuthService.getGithubId() || "";

    const handleNoteClick = (note: Note) => {
        setSelectedNote(note);
        setIsEditing(false);
        setIsCreating(false);
        setTitle(note.title);
        setContent(note.content);
        setDevelopType(note.developType);
        setSaveError(null);
    };

    const handleNewNote = () => {
        setSelectedNote(null);
        setIsEditing(false);
        setIsCreating(true);
        setTitle("");
        setContent("");
        setDevelopType(DevelopType.FRONTEND);
        setSaveError(null);
    };

    const handleEditNote = () => {
        if (selectedNote) {
            setIsEditing(true);
            setIsCreating(false);
            setTitle(selectedNote.title);
            setContent(selectedNote.content);
            setDevelopType(selectedNote.developType);
            setSaveError(null);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        setIsCreating(false);
        setSaveError(null);
        if (selectedNote) {
            setTitle(selectedNote.title);
            setContent(selectedNote.content);
            setDevelopType(selectedNote.developType);
        } else {
            setTitle("");
            setContent("");
            setDevelopType(DevelopType.FRONTEND);
        }
    };

    const handleSave = async (event: React.FormEvent) => {
        event.preventDefault();
        setIsSaving(true);
        setSaveError(null);

        try {
            if (!currentGitHubId) {
                setSaveError("사용자 정보를 찾을 수 없습니다.");
                return;
            }

            if (isCreating) {
                const newNote = await NoteService.createNote(currentGitHubId, {
                    title: title.trim(),
                    content: content.trim(),
                    developType: developType,
                });

                setQuery((previous) => ({ ...previous, page: 0 }));

                setSelectedNote(newNote);
                setIsCreating(false);
            } else if (isEditing && selectedNote) {
                const updatedNote = await NoteService.updateNote(currentGitHubId, selectedNote.id.toString(), {
                    title: title.trim(),
                    content: content.trim(),
                    developType: developType,
                });

                setQuery((previous) => ({ ...previous }));
                setSelectedNote(updatedNote);
                setIsEditing(false);
            }

            if (onSave) {
                onSave();
            }
        } catch (err: any) {
            console.error("회고 저장 실패:", err);
            setSaveError(err.response?.data?.error?.message || "회고 저장에 실패했습니다.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleBack = () => {
        if (onCancel) {
            onCancel();
        } else {
            navigate("/main");
        }
    };

    useEffect(() => {
        if (!currentGitHubId) {
            setNotes([]);
            setTotalPages(0);
            setNotesError("로그인이 필요합니다.");
            setLoadingNotes(false);
            return;
        }
        const controller = new AbortController();
        const params = {
            page: query.page,
            keyword: query.keyword || undefined,
            developType: query.developType === "ALL" ? undefined : query.developType,
        };
        setLoadingNotes(true);
        setNotesError(null);
        NoteService.getNotes(currentGitHubId, params, controller.signal)
            .then((result) => {
                if (controller.signal.aborted) return;
                const lastPage = Math.max(0, result.totalPages - 1);
                if (query.page > lastPage) {
                    setQuery((previous) => ({ ...previous, page: lastPage }));
                    return;
                }
                setNotes(result.notes);
                setTotalPages(result.totalPages);
            })
            .catch((error) => {
                if (!controller.signal.aborted) {
                    setNotesError(error.response?.data?.error?.message || "회고 목록을 불러올 수 없습니다.");
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoadingNotes(false);
            });
        return () => controller.abort();
    }, [currentGitHubId, query]);

    useEffect(() => {
        if (initialNote) {
            setSelectedNote(initialNote);
            setTitle(initialNote.title);
            setContent(initialNote.content);
            setDevelopType(initialNote.developType);
        }
    }, [initialNote]);

    return (
        <Layout>
            <main className="frame page">
                <NotePageHeader onBack={handleBack} onNewNote={handleNewNote} />

                <div className="note-workspace">
                    <NoteListPanel
                        notes={notes}
                        loading={loadingNotes}
                        error={notesError}
                        selectedNoteId={selectedNote?.id ?? null}
                        searchKeyword={searchKeyword}
                        selectedFilter={query.developType}
                        page={query.page}
                        totalPages={totalPages}
                        onPageChange={(page) => setQuery((previous) => ({ ...previous, page }))}
                        onSearchKeywordChange={setSearchKeyword}
                        onSearch={(keyword) => setQuery((previous) => ({ ...previous, keyword: keyword.trim(), page: 0 }))}
                        onFilterChange={(developType) => setQuery((previous) => ({ ...previous, developType, page: 0 }))}
                        onRetry={() => setQuery((previous) => ({ ...previous }))}
                        onSelectNote={handleNoteClick}
                        onNewNote={handleNewNote}
                    />

                    <div className="surface note-reader">
                        {isCreating || isEditing ? (
                            <NoteForm
                                isCreating={isCreating}
                                title={title}
                                content={content}
                                developType={developType}
                                isSaving={isSaving}
                                saveError={saveError}
                                onTitleChange={setTitle}
                                onContentChange={setContent}
                                onDevelopTypeChange={setDevelopType}
                                onCancel={handleCancel}
                                onSubmit={handleSave}
                            />
                        ) : selectedNote ? (
                            <NoteDetail note={selectedNote} onEdit={handleEditNote} />
                        ) : (
                            <NotePlaceholder />
                        )}
                    </div>
                </div>
            </main>
        </Layout>
    );
};

export default NotePage;

import React, { useState } from "react";
import { useQuickLinks } from "@/hooks/useQuickLinks";
import QuickLinkCard from "./QuickLinkCard";

interface Props {
    githubId: string | undefined;
}

const LeftSidebar: React.FC<Props> = ({ githubId }) => {
    const { quickLinks, isLoading, error, addQuickLink, deleteQuickLink } = useQuickLinks(githubId);

    const [isAdding, setIsAdding] = useState(false);
    const [title, setTitle] = useState("");
    const [url, setUrl] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !url.trim()) return;

        setIsSubmitting(true);
        // URL에 프로토콜이 없으면 자동으로 추가
        let formattedUrl = url.trim();
        if (!/^https?:\/\//i.test(formattedUrl)) {
            formattedUrl = `https://${formattedUrl}`;
        }

        const success = await addQuickLink({ title: title.trim(), url: formattedUrl });
        setIsSubmitting(false);

        if (success) {
            setTitle("");
            setUrl("");
            setIsAdding(false);
        }
    };

    if (!githubId) return null;

    return (
        <section className="surface panel-padding">
            <div className="section-heading">
                <h2>빠른 링크</h2>
                <button className="button small" onClick={() => setIsAdding(!isAdding)} aria-expanded={isAdding}>
                    {isAdding ? "닫기" : "+ 추가"}
                </button>
            </div>
            {isAdding && (
                <form onSubmit={handleSubmit} className="link-form">
                    <label>
                        사이트 이름
                        <input
                            className="field"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="GitHub"
                            autoFocus
                        />
                    </label>
                    <label>
                        URL
                        <input
                            className="field"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="github.com"
                        />
                    </label>
                    <button className="button primary" disabled={!title.trim() || !url.trim() || isSubmitting}>
                        {isSubmitting ? "추가 중..." : "링크 저장"}
                    </button>
                </form>
            )}
            {isLoading && (
                <p className="panel-message" role="status">
                    링크를 불러오는 중…
                </p>
            )}
            {error && (
                <p className="notice" role="alert">
                    {error}
                </p>
            )}
            {!isLoading && !error && quickLinks.length === 0 && !isAdding && (
                <p className="panel-message">저장된 링크가 없습니다.</p>
            )}
            <div className="link-list">
                {quickLinks.map((link) => (
                    <QuickLinkCard key={link.id} link={link} onDelete={deleteQuickLink} />
                ))}
            </div>
        </section>
    );
};

export default LeftSidebar;

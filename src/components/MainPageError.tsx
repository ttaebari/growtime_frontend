import Layout from "./Layout";

export default function MainPageError({ message, onRetry }: { message: string; onRetry: () => void }) {
    return (
        <Layout>
            <main className="state-page">
                <div className="surface state-panel" role="alert">
                    <h1>대시보드를 열 수 없습니다</h1>
                    <p>{message}</p>
                    <button className="button primary" onClick={onRetry}>
                        다시 시도
                    </button>
                </div>
            </main>
        </Layout>
    );
}

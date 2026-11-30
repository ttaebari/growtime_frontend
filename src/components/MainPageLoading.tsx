import Layout from "./Layout";

export default function MainPageLoading() {
    return (
        <Layout>
            <main className="state-page">
                <div className="state-panel" role="status">
                    <span className="spinner" />
                    대시보드를 불러오는 중…
                </div>
            </main>
        </Layout>
    );
}

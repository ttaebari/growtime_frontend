import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { AuthService } from "@/services/authService";
import { consumeGitHubCallback } from "@/services/githubOAuthState";

const Callback = () => {
    const navigate = useNavigate();
    const [statusMessage, setStatusMessage] = useState("서버 준비 중...");

    const processedRef = useRef(false);

    useEffect(() => {
        const handleLogin = async () => {
            if (processedRef.current) return;
            processedRef.current = true;

            try {
                const code = consumeGitHubCallback(new URLSearchParams(window.location.search), window.sessionStorage);
                window.history.replaceState(window.history.state, "", window.location.pathname);
                await AuthService.waitForBackendReady();
                setStatusMessage("로그인 처리 중...");
                await AuthService.login(code);
                navigate("/main", { replace: true });
            } catch (error: any) {
                const errorMessage =
                    error.response?.data?.error?.message ||
                    error.response?.data?.message ||
                    error.message ||
                    "로그인 처리에 실패했습니다.";
                navigate("/", { replace: true, state: { loginError: errorMessage } });
            }
        };

        handleLogin();
    }, [navigate]);

    return (
        <Layout publicPage>
            <main className="state-page">
                <div className="surface state-panel" role="status">
                    <span className="spinner" />
                    <h1>{statusMessage}</h1>
                    <p>첫 접속은 1~2분 걸릴 수 있습니다.</p>
                </div>
            </main>
        </Layout>
    );
};

export default Callback;

import { useState, useEffect, FC } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { AuthService } from "@/services/authService";
import { beginGitHubLogin } from "@/services/githubOAuthState";

// GitHub에 등록한 주소에서 로그인을 시작해야 같은 탭의 state를 읽을 수 있다.
const productionCallback = new URL("https://growtime-frontend-nine.vercel.app/callback");

// 로그인 페이지 컴포넌트
const LoginPage: FC = () => {
    const location = useLocation();
    const [error, setError] = useState<string | null>(location.state?.loginError ?? null);
    const navigate = useNavigate();
    const loginOnProductionSite = import.meta.env.PROD && window.location.origin !== productionCallback.origin;

    useEffect(() => {
        if (AuthService.isAuthenticated()) {
            navigate("/main");
        }
    }, [navigate]);

    const handleLogin = () => {
        const clientId = import.meta.env.VITE_GITHUB_CLIENT_ID;
        if (loginOnProductionSite) {
            window.location.assign(productionCallback.origin);
            return;
        }
        const redirectUri = import.meta.env.PROD
            ? productionCallback.href
            : import.meta.env.VITE_GITHUB_REDIRECT_URI || `${window.location.origin}/callback`;
        const scope = (import.meta.env.VITE_GITHUB_SCOPE || "read:user user:email").replaceAll(",", " ");

        if (!clientId) {
            setError("GitHub Client ID가 설정되지 않았습니다.");
            return;
        }

        const params = new URLSearchParams({
            client_id: clientId,
            redirect_uri: redirectUri,
            scope,
        });
        try {
            params.set("state", beginGitHubLogin(window.sessionStorage));
        } catch {
            setError("로그인 요청을 저장할 수 없습니다. 브라우저의 저장소 설정을 확인해 주세요.");
            return;
        }
        const githubAuthUrl = `https://github.com/login/oauth/authorize?${params.toString()}`;
        window.location.href = githubAuthUrl;
    };

    return (
        <Layout publicPage>
            <main className="login-page frame">
                <div className="login-panel">
                    <div className="login-copy">
                        <p className="login-category">산업기능요원 복무 기록</p>
                        <h1>
                            복무 일정과
                            <br />
                            개발 회고<span>.</span>
                        </h1>
                        <p className="login-description">
                            제대까지 남은 시간을 확인하고,
                            <br />
                            오늘의 개발 경험을 기록하세요.
                        </p>
                        {error && (
                            <p className="notice" role="alert">
                                {error}
                            </p>
                        )}
                        <button className="button primary login-button" onClick={handleLogin}>
                            <svg aria-hidden="true" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0C5.37 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.419-1.305.763-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.30.653 1.653.242 2.874.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.824 1.102.824 2.222v3.293c0 .319.192.694.801.576C20.565 21.797 24 17.299 24 12c0-6.627-5.373-12-12-12z" />
                            </svg>
                            {loginOnProductionSite ? "운영 사이트에서 로그인" : "GitHub로 로그인"}
                            <span aria-hidden="true" className="login-arrow">
                                ↗
                            </span>
                        </button>
                    </div>
                    <div className="calendar-photo">
                        <img src="/desk-calendar.webp" alt="" width="1122" height="1402" />
                    </div>
                </div>
            </main>
        </Layout>
    );
};

export default LoginPage;

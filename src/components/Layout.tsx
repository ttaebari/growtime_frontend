import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "@/context/ThemeContext";
import { AuthService } from "@/services/authService";

interface LayoutProps {
    children: ReactNode;
    publicPage?: boolean;
}

export default function Layout({ children, publicPage = false }: LayoutProps) {
    const { theme, toggleTheme } = useTheme();
    const themeLabel = theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환";

    return (
        <div className="app-layout">
            <header className="app-header">
                <div className="app-header-inner">
                    <Link to={publicPage ? "/" : "/main"} className="brand" aria-label="GrowTime 홈">
                        <img className="brand-mark" src="/growtime-mark.svg" width="31" height="31" alt="" />
                        GrowTime
                    </Link>
                    {!publicPage && (
                        <nav className="main-nav" aria-label="주 메뉴">
                            <NavLink to="/main">대시보드</NavLink>
                            <NavLink to="/note">개발 회고</NavLink>
                        </nav>
                    )}
                    <div className="header-actions">
                        <button
                            className="icon-button"
                            onClick={toggleTheme}
                            aria-label={themeLabel}
                            title={themeLabel}
                        >
                            <svg
                                aria-hidden="true"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                            >
                                {theme === "dark" ? (
                                    <>
                                        <circle cx="12" cy="12" r="4" />
                                        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                                    </>
                                ) : (
                                    <path d="M20.6 14.3A9 9 0 0 1 9.7 3.4a9 9 0 1 0 10.9 10.9Z" />
                                )}
                            </svg>
                        </button>
                        {!publicPage && (
                            <button className="text-button" onClick={AuthService.logout}>
                                로그아웃
                            </button>
                        )}
                    </div>
                </div>
            </header>
            {children}
            <footer className="app-footer">
                <div className="frame app-footer-inner">
                    <small>© {new Date().getFullYear()} GrowTime</small>
                    <a href="https://github.com/ttaebari/growtime">프로젝트 GitHub</a>
                </div>
            </footer>
        </div>
    );
}

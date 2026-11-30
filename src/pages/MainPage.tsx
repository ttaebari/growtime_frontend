import "./dashboard.css";
import { useState, useEffect, FC } from "react";
import DDayDisplay from "@/components/DDayDisplay";
import ServiceDateForm from "@/components/ServiceDateForm";
import { User, DDayInfo } from "@/types/user/types";
import { useNavigate } from "react-router-dom";
import MainPageError from "@/components/MainPageError";
import MainPageLoading from "@/components/MainPageLoading";
import Layout from "@/components/Layout";
import { AuthService } from "@/services/authService";
import { UserService } from "@/services/userService";
import LeftSidebar from "@/components/sidebar/LeftSidebar";
import RightSidebar from "@/components/sidebar/RightSidebar";
import { useGitHubContributions } from "@/hooks/useGitHubContributions";
import ContributionCalendar from "@/components/github/ContributionCalendar";
import ContributionStats from "@/components/github/ContributionStats";

const MainPage: FC = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [dDayInfo, setDDayInfo] = useState<DDayInfo | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    // GitHub 잔디심기 데이터 로드
    const { contributions, stats, isLoading: isGitHubLoading } = useGitHubContributions(user?.login || null);

    // 사용자 정보 로드
    const loadUserInfo = async () => {
        try {
            const githubId = AuthService.getGithubId();
            if (!githubId) {
                AuthService.clearAuth();
                navigate("/", { replace: true });
                return;
            }

            const userData = await UserService.getUser(githubId);
            setUser(userData);

            // 복무 날짜가 설정되어 있으면 D-day 정보도 로드
            if (userData.entryDate && userData.dischargeDate) {
                await loadDDayInfo(githubId);
            }
        } catch (err: any) {
            console.error("사용자 정보 로드 실패:", err);
            if (err.response?.status === 404 && err.response?.data?.error?.code === "USER_NOT_FOUND") {
                AuthService.clearAuth();
                navigate("/", { replace: true });
                return;
            }
            setError("사용자 정보를 불러올 수 없습니다.");
        } finally {
            setIsLoading(false);
        }
    };

    // D-day 정보 로드
    const loadDDayInfo = async (githubId: string) => {
        try {
            const dDayData = await UserService.getDDay(githubId);
            setDDayInfo(dDayData);
        } catch (err) {
            console.error("D-day 정보 로드 실패:", err);
            setError("D-day 정보 로드에 실패했습니다.");
        }
    };

    // 복무 날짜 저장
    const handleSaveServiceDates = async (entryDate: string, dischargeDate: string) => {
        setIsSaving(true);
        setError("");

        try {
            const githubId = AuthService.getGithubId();
            if (!githubId) return;

            const updatedUser = await UserService.saveServiceDates(githubId, entryDate, dischargeDate);
            setUser(updatedUser);
            await loadDDayInfo(githubId);
        } catch (err: any) {
            console.error("복무 정보 저장 실패:", err);
            // UserService likely throws an error rejected from api interceptor
            // api interceptor rejects with error object. error.response?.data is ApiResponse error
            const errorMessage = err.response?.data?.error?.message || "복무 정보 저장에 실패했습니다.";
            setError(errorMessage);
        } finally {
            setIsSaving(false);
        }
    };

    useEffect(() => {
        loadUserInfo();
    }, []);

    if (isLoading) {
        return <MainPageLoading />;
    }

    if (error) {
        return <MainPageError message={error} onRetry={() => window.location.reload()} />;
    }

    return (
        <Layout>
            <main className="frame page">
                <header className="page-heading">
                    <h1>복무 대시보드</h1>
                    {user && (
                        <div className="profile">
                            {user.avatarUrl && <img src={user.avatarUrl} alt="" width="32" height="32" />}
                            <span>{user.name || user.login}</span>
                        </div>
                    )}
                </header>
                <div className="dashboard-grid">
                    <div className="panel-stack">
                        {dDayInfo ? (
                            <DDayDisplay dDayInfo={dDayInfo} />
                        ) : (
                            <ServiceDateForm onSubmit={handleSaveServiceDates} isLoading={isSaving} />
                        )}
                        {user?.login && (contributions || isGitHubLoading) && (
                            <section className="surface panel-padding">
                                <div className="section-heading">
                                    <h2>GitHub 활동</h2>
                                    <span className="meta">최근 12주</span>
                                </div>
                                <ContributionCalendar contributions={contributions} isLoading={isGitHubLoading} />
                                {stats && <ContributionStats stats={stats} />}
                            </section>
                        )}
                    </div>
                    <div className="panel-stack">
                        <RightSidebar />
                        <LeftSidebar githubId={user?.githubId} />
                    </div>
                </div>
            </main>
        </Layout>
    );
};

export default MainPage;

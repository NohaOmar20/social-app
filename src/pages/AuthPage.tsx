import { useState } from "react";
import { useAppSelector } from "@/app/hooks";
import { Navigate } from "react-router-dom";
import { LoginForm, RegisterForm } from "@/features/auth/components";
import PageContainer from "@/shared/components/layout/PageContainer";
export default function AuthPage() {
  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  if (isAuthenticated) {
    return <Navigate to="/feed" replace />;
  }

  return (
    <PageContainer className="min-h-screen bg-[#C5DAF4] px-4 py-8 sm:py-12 flex-col lg:flex-row items-center lg:items-center justify-center lg:justify-between">
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-6 sm:gap-8 lg:flex-row lg:items-center lg:justify-between lg:min-h-[calc(100vh-6rem)]">
        {/* Left section: About Route Academy (hidden on mobile, visible on lg) */}
        <div className="hidden lg:flex lg:flex-col lg:items-start lg:gap-6">
          <h1 className="text-5xl font-extrabold tracking-tight text-[#00298d] sm:text-6xl">
            Social App
          </h1>
          <p className="mt-4 text-2xl font-medium leading-snug text-slate-800">
            Connect with friends and the world around you on Social App.
          </p>
          <div className="mt-6 rounded-2xl border border-[#c9d5ff] bg-white/80 p-4 shadow-sm backdrop-blur sm:p-5">
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#00298d]">
              ABOUT ROUTE ACADEMY
            </p>
            <p className="mt-1 text-lg font-bold text-slate-900">
              Egypt's Leading IT Training Center Since 2012
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Route Academy provides comprehensive IT training programs designed to equip
              students with the skills needed for today's tech industry. With experienced
              instructors and hands-on projects, we bridge the gap between theory and
              practice.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              <div className="rounded-xl border border-[#c9d5ff] bg-[#f2f6ff] px-3 py-2">
                <p className="text-base font-extrabold text-[#00298d]">
                  2012
                </p>
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                  FOUNDED
                </p>
              </div>
              <div className="rounded-xl border border-[#c9d5ff] bg-[#f2f6ff] px-3 py-2">
                <p className="text-base font-extrabold text-[#00298d]">
                  40K+
                </p>
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                  GRADUATES
                </p>
              </div>
              <div className="rounded-xl border border-[#c9d5ff] bg-[#f2f6ff] px-3 py-2">
                <p className="text-base font-extrabold text-[#00298d]">
                  50+
                </p>
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                  PARTNER COMPANIES
                </p>
              </div>
              <div className="rounded-xl border border-[#c9d5ff] bg-[#f2f6ff] px-3 py-2">
                <p className="text-base font-extrabold text-[#00298d]">
                  5
                </p>
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                  BRANCHES
                </p>
              </div>
              <div className="rounded-xl border border-[#c9d5ff] bg-[#f2f6ff] px-3 py-2">
                <p className="text-base font-extrabold text-[#00298d]">
                  20
                </p>
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                  DIPLOMAS AVAILABLE
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right section: Auth card */}
        <div className="w-full max-w-107.5 space-y-4">
          {/* On mobile only: small heading and subheading */}
          <div className="lg:hidden">
            <h1 className="text-2xl font-extrabold text-[#00298d]">
              Social App
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Connect with friends and the world around you on Social App.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-4 sm:p-6">
            {/* Tabs pill */}
            <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
              <button
                onClick={() => setTab("signin")}
                className={`
                  rounded-lg py-2 text-sm font-extrabold transition-colors
                  ${tab === "signin" ? "bg-white text-[#00298d] shadow-sm" : "text-slate-600 hover:text-slate-800"}
                `}
              >
                Login
              </button>
              <button
                onClick={() => setTab("signup")}
                className={`
                  rounded-lg py-2 text-sm font-extrabold transition-colors
                  ${tab === "signup" ? "bg-white text-[#00298d] shadow-sm" : "text-slate-600 hover:text-slate-800"}
                `}
              >
                Register
              </button>
            </div>

            {/* Heading and subheading */}
            <h2 className="text-2xl font-extrabold text-slate-900">
              {tab === "signin" ? "Log in to Social App" : "Create New Account"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {tab === "signin"
                ? "Log in and continue your social journey."
                : "Join the Social App community today."}
            </p>

            {/* Form */}
            {tab === "signin" ? <LoginForm /> : <RegisterForm />}
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

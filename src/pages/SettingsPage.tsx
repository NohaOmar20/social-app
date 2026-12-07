import { KeyRound } from "lucide-react";
import { ChangePasswordForm } from "@/features/settings/components";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Change Password */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e7f3ff] text-[#1877f2]">
            <KeyRound size={18} />
          </span>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Change Password
            </h1>
            <p className="text-sm text-slate-500">
              Keep your account secure by using a strong password.
            </p>
          </div>
        </div>
        <ChangePasswordForm />
      </section>
      
    </div>
  );
}

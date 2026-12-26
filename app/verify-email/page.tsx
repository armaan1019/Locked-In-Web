"use client";

import { useEffect, useState } from "react";
import {
  getAuth,
  applyActionCode,
  verifyPasswordResetCode,
  confirmPasswordReset,
} from "firebase/auth";
import { initializeApp, getApps } from "firebase/app";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

if (!getApps().length) {
  initializeApp(firebaseConfig);
}

const auth = getAuth();

type Status = "loading" | "success" | "error" | "reset";

export default function VerifyEmailPage() {
  const [status, setStatus] = useState<Status>("loading");
  const [actionCode, setActionCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleAction = async () => {
      const params = new URLSearchParams(window.location.search);

      const mode = params.get("mode");
      const oobCode = params.get("oobCode");

      if (!oobCode) {
        setStatus("error");
        return;
      }

      try {
        if (mode === "verifyEmail") {
          await applyActionCode(auth, oobCode);
          setStatus("success");
        } else if (mode === "resetPassword") {
          await verifyPasswordResetCode(auth, oobCode);
          setActionCode(oobCode);
          setStatus("reset");
        } else {
          setStatus("error");
        }
      } catch (error) {
        console.error("Firebase action failed:", error);
        setStatus("error");
      }
    };

    handleAction();
  }, []);

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await confirmPasswordReset(auth, actionCode, password);
      setStatus("success");
    } catch (error) {
      console.error("Password reset failed:", error);
      setErrorMessage("Unable to reset password. Please request a new link.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md text-center">

        {/* Logo */}
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold tracking-tight">
            LOCKED <span className="text-[#2196F3]">IN</span>
          </h1>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-white/10 bg-[#0d0d0d] px-8 py-10 shadow-2xl">

          {status === "loading" && (
            <>
              <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-[#2196F3]/10">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-white/10 border-t-[#2196F3]" />
              </div>

              <h2 className="text-2xl font-bold">
                Verifying your email
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Just a moment while we verify your email address.
              </p>
            </>
          )}

          {status === "success" && (
            <>
              {/* Check Icon */}
              <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-[#2196F3]/15">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-8 w-8 text-[#2196F3]"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              <h2 className="text-2xl font-bold">
                {new URLSearchParams(window.location.search).get("mode") === "resetPassword"
                  ? "Password Reset Successful"
                  : "Email Verified"}
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                {new URLSearchParams(window.location.search).get("mode") === "resetPassword"
                  ? "Your password has been successfully reset. You can now log in with your new password."
                  : "Your email address has been successfully verified. You're officially Locked In."
                }
              </p>

              <a
                href="https://lockedinfitness.app"
                className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-[#2196F3] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1E88E5] active:scale-[0.98]"
              >
                Open Locked In
              </a>
            </>
          )}

          {status === "error" && (
            <>
              {/* Error Icon */}
              <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-8 w-8 text-red-400"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>

              <h2 className="text-2xl font-bold">
                Verification Link Invalid
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                This verification link may have expired or already been
                used. Please return to the Locked In app and request a
                new verification email.
              </p>

              <a
                href="https://lockedinfitness.app"
                className="mt-8 inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Return to Locked In
              </a>
            </>
          )}

          {status === "reset" && (
            <>
              <h2 className="text-2xl font-bold">
                Reset Your Password
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Enter a new password for your Locked In account.
              </p>

              <form onSubmit={handlePasswordReset} className="mt-8 space-y-4">
                <input
                  type="password"
                  placeholder="New password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-[#2196F3]"
                />

                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-[#2196F3]"
                />

                {errorMessage && (
                  <p className="text-sm text-red-400">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-[#2196F3] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1E88E5] disabled:opacity-50"
                >
                  {isSubmitting ? "Resetting Password..." : "Reset Password"}
                </button>
              </form>
            </>
          )}
        </div>

        <p className="mt-6 text-xs text-gray-600">
          © {new Date().getFullYear()} Locked In
        </p>
      </div>
    </main>
  );
}
"use client";

import { useEffect, useState } from "react";
import {
  getAuth,
  applyActionCode,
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

type Status = "loading" | "success" | "error";

export default function VerifyEmailPage() {
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const verifyEmail = async () => {
      const params = new URLSearchParams(window.location.search);

      const mode = params.get("mode");
      const oobCode = params.get("oobCode");

      if (mode !== "verifyEmail" || !oobCode) {
        setStatus("error");
        return;
      }

      try {
        await applyActionCode(auth, oobCode);
        setStatus("success");
      } catch (error) {
        console.error("Email verification failed:", error);
        setStatus("error");
      }
    };

    verifyEmail();
  }, []);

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
                Email Verified
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Your email address has been successfully verified.
                You're officially Locked In.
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
        </div>

        <p className="mt-6 text-xs text-gray-600">
          © {new Date().getFullYear()} Locked In
        </p>
      </div>
    </main>
  );
}
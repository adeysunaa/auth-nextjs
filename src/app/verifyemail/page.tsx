"use client";

import axios from "axios";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { MailCheck, CircleX, LoaderCircle } from "lucide-react";

export default function VerifyEmailPage() {
  const [token, setToken] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState(false);

  const verifyUserEmail = async () => {
    try {
      await axios.post("/api/users/verifyemail", { token });
      setVerified(true);
    } catch (error: any) {
      setError(true);
      console.log(error.response.data);
    }
  };

  useEffect(() => {
    const urlToken = window.location.search.split("=")[1];
    setToken(urlToken || "");
  }, []);

  useEffect(() => {
    if (token.length > 0) {
      verifyUserEmail();
    }
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md text-center">
        {!verified && !error && (
          <>
            <LoaderCircle
              className="mx-auto mb-4 text-blue-600 animate-spin"
              size={56}
            />

            <h1 className="text-3xl font-bold text-gray-800">Verify Email</h1>

            <p className="text-gray-500 mt-3">
              Please wait while we verify your email address.
            </p>
          </>
        )}
        <MailCheck className="mx-auto mb-4 text-green-600" size={56} />
        {verified && (
          <>
            <h1 className="text-3xl font-bold text-gray-800">Email Verified</h1>

            <p className="text-gray-500 mt-3 mb-6">
              Your email has been successfully verified.
            </p>

            <Link
              href="/login"
              className="
            inline-block
            w-full
            bg-blue-600
            hover:bg-blue-700
            text-white
            py-3
            rounded-xl
            transition
            "
            >
              Go to Login
            </Link>
          </>
        )}

        {error && (
          <>
            <CircleX className="mx-auto mb-4 text-red-600" size={56} />

            <h1 className="text-3xl font-bold text-gray-800">
              Verification Failed
            </h1>

            <p className="text-gray-500 mt-3 mb-6">
              The verification link is invalid or expired.
            </p>

            <Link
              href="/login"
              className="
            inline-block
            w-full
            bg-gray-800
            hover:bg-gray-900
            text-white
            py-3
            rounded-xl
            transition
            "
            >
              Back to Login
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

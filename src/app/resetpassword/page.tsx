"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { LockKeyhole } from "lucide-react";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setToken(window.location.search.split("=")[1] || "");
  }, []);

  const resetPassword = async () => {
    try {
      setLoading(true);
      await axios.post("/api/users/resetpassword", { token, password });
      toast.success("Password changed");
      router.push("/login");
    } catch (error: any) {
      toast.error(error.response.data.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <LockKeyhole className="mx-auto mb-5 text-blue-600" size={56} />

        <h1 className="text-3xl font-bold text-center text-gray-800">
          Reset Password
        </h1>

        <p className="text-center text-gray-500 mt-3 mb-8">
          Create a new password for your account.
        </p>

        <label
          htmlFor="password"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          New Password
        </label>

        <input
          id="password"
          type="password"
          placeholder="Enter your new password"
          className="
        w-full
        h-12
        rounded-xl
        border
        border-gray-300
        px-4
        text-black
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
        "
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={resetPassword}
          disabled={loading || !password}
          className="
        w-full
        mt-6
        bg-blue-600
        hover:bg-blue-700
        text-white
        py-3
        rounded-xl
        transition
        disabled:bg-gray-400
        disabled:cursor-not-allowed
        "
        >
          {loading ? "Updating..." : "Update Password"}
        </button>
      </div>
    </div>
  );
}

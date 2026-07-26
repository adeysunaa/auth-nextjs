"use client";

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { MailQuestion } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    try {
      setLoading(true);
      const res = await axios.post("/api/users/forgotpassword", { email });
      toast.success(res.data.message);
    } catch (error: any) {
      toast.error(error.response.data.error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <MailQuestion className="mx-auto mb-5 text-blue-600" size={56} />

        <h1 className="text-3xl font-bold text-center text-gray-800">
          Forgot Password
        </h1>

        <p className="text-center text-gray-500 mt-3 mb-8">
          Enter your email to receive a reset link.
        </p>

        <label
          htmlFor="email"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Email Address
        </label>

        <input
          id="email"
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
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={onSubmit}
          className="
        w-full
        mt-6
        bg-blue-600
        hover:bg-blue-700
        text-white
        py-3
        rounded-xl
        transition
        "
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>
      </div>
    </div>
  );
}

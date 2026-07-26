"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });
  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoadinng] = React.useState(false);

  const onLogin = async () => {
    try {
      setLoadinng(true);
      const response = await axios.post("/api/users/login", user);
      console.log("login success", response.data);
      toast.success("Login successfully.");
      router.push("/profile");
    } catch (error: any) {
      console.log("FULL ERROR:", error.response?.data);
      toast.error(error.response?.data?.error);
    } finally {
      setLoadinng(false);
    }
  };

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          {loading ? "Loging In..." : "Log In"}
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Welcome back! Please log in to continue.
        </p>
        <label
          htmlFor="email"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Email Address
        </label>
        <input
          className="w-full rounded-xl border border-gray-300 px-4 py-3 mb-4 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          id="email"
          type="text"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          placeholder="example@gmail.com"
        />
        <label
          htmlFor="password"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Password
        </label>
        <input
          className="w-full rounded-xl border border-gray-300 px-4 py-3 mb-4 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          id="password"
          type="password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          placeholder="••••••••••••"
        />
        <button
          onClick={onLogin}
          disabled={buttonDisabled}
          className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition disabled:bg-gray-400"
        >
          Log In
        </button>
        <div className="flex justify-between text-sm mt-4">
          <Link
            href="/forgotpassword"
            className="text-blue-600 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <p className="text-center mt-6 text-gray-500">
          Don't have an account?
          <Link href="/signup" className="text-blue-600 ml-1 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

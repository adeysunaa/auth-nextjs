"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function SignupPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });

  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoadinng] = React.useState(false);

  const onSignup = async () => {
    try {
      setLoadinng(true);
      const response = await axios.post("api/users/signup", user);
      console.log("Signup successfully", response.data);
      router.push("/login");
    } catch (error: any) {
      console.log("Signup failed", error.message);
      toast.error(error.message);
    } finally {
      setLoadinng(false);
    }
  };

  useEffect(() => {
    if (
      user.email.length > 0 &&
      user.password.length > 0 &&
      user.username.length > 0
    ) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          {loading ? "Processing..." : "Create Account"}
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Sign up to get started
        </p>
        <label
          htmlFor="username"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Username
        </label>
        <input
          className="w-full rounded-xl border  border-gray-300 px-4 py-3 mb-5  text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          id="username"
          type="text"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
          placeholder="username"
        />
        <label
          htmlFor="email"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Email
        </label>
        <input
          className="w-full rounded-xl border  border-gray-300 px-4 py-3 mb-5  text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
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
          className="w-full rounded-xl border  border-gray-300 px-4 py-3 mb-5  text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          id="password"
          type="password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          placeholder="••••••••••••"
        />
        <button
          onClick={onSignup}
          disabled={buttonDisabled}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? "Processing..." : "Create Account"}
        </button>
        <p className="text-center mt-6 text-gray-500">
          Already have an account?
          <Link href="/login" className="text-blue-600 ml-1 hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}

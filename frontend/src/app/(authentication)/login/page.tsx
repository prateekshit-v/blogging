import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";

const page = () => {
  async function handleLogin(formData: FormData) {
    "use server";
    const username = formData.get("username");
    const password = formData.get("password");
    if (username === "admin" && password === "admin") {
      redirect("/dashboard");
    } else {
      redirect("/login");
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
        <form action={handleLogin}>
          <div className="mb-4">
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700"
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              className="mt-1 p-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="mt-1 p-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="justify-between flex">
            <Link
              href="/signup"
              className="text-center bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
            >
              Sign Up
            </Link>
            <button
              type="submit"
              className="text-center bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
            >
              Log In
            </button>
            <Link
              href="/forgot-password"
              className="text-center bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
            >
              Forgot Password
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default page;

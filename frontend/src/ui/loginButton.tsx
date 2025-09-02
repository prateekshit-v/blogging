"use client";
import Link from "next/link";
import React from "react";

const button = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  async function handleLogin() {
    const username = document.querySelector("username");
    const password = document.querySelector("password");
  }
  return (
    <div>
      <Link href="/"></Link>
      <button onClick={handleLogin}> {children}</button>
    </div>
  );
};

export default button;

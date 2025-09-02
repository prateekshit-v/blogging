'use client';

import { useEffect } from "react";
import { useRouter } from "next/router";
import Image from "next/image";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    if (!router) {
      console.error("Router is not available");
      return;
    }
    // Example redirect or action
    // router.push('/some-path');
  }, [router]);

  return (
    <div>
      <h1>Welcome to the Blogging App</h1>
      {/* Add more content here */}
    </div>
  );
}

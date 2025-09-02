import React from "react";

const page = async ({ params }: { params: Promise<{ slug: string[] }> }) => {
  const { slug } = await params;
  if (slug?.length === 1 && slug[0] === "login") {
    return <div>LOGIN</div>;
  }
  return <div>Documentation</div>;
};

export default page;

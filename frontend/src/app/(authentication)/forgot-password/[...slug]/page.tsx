import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Page Not Found</h1>
        <p className="text-gray-600">
          The page you are looking for under /forgot-password does not exist.
        </p>
        <Link
          href="/forgot-password"
          className="mt-4 inline-block bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
        >
          Back to Forgot Password
        </Link>
      </div>
    </div>
  );
}

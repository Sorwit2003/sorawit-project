import { Link } from "react-router-dom";
import { CircleAlert } from "lucide-react";

function NotFoundPage() {
  return (
    <main className="flex min-h-[580px] flex-col items-center justify-center bg-white px-4 text-center">
      <CircleAlert size={64} strokeWidth={2} />
      <h1 className="mt-8 text-2xl font-bold">Page Not Found</h1>
      <Link
        to="/"
        className="mt-6 rounded-full bg-[#0e0c0a] px-7 py-3 font-medium text-white hover:bg-[#43403b]"
      >
        Go To Homepage
      </Link>
    </main>
  );
}

export default NotFoundPage;
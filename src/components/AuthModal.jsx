import { X } from "lucide-react";

function AuthModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
      <div className="relative w-full max-w-md rounded-2xl bg-[#f9f8f6] p-10 text-center">
        <button onClick={onClose} aria-label="ปิด" className="absolute right-4 top-4 cursor-pointer">
          <X size={20} />
        </button>
        <h2 className="text-3xl font-semibold">Create an account to continue</h2>
        <button className="mt-6 rounded-full bg-[#26231e] px-8 py-3 text-white">
          Create account
        </button>
        <p className="mt-6 text-sm text-[#75716b]">
          Already have an account? <a href="#" className="text-[#26231e] underline">Log in</a>
        </p>
      </div>
    </div>
  );
}

export default AuthModal;
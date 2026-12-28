import { useState } from "react";
import { Copy, Smile } from "lucide-react";
import AuthModal from "./AuthModal";
import CommentList from "./CommentList";
import ShareButtons from "./ShareButtons";
import { toast } from "sonner";

function ArticleActions() {
  const [showModal, setShowModal] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Copied!", { description: "คัดลอกลิงก์บทความแล้ว" });
    } catch {
      toast.error("คัดลอกลิงก์ไม่สำเร็จ");
    }
  }

  const pill = "flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#75716b] bg-white px-8 py-3";

  return (
    <>
      <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-[#efeeeb] p-4 sm:flex-row sm:justify-between">
        <button onClick={() => setShowModal(true)} className={pill}>
          <Smile size={20} /> 321
        </button>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button onClick={copyLink} className={pill}>
          <Copy size={20} /> Copy link
          </button>
          <ShareButtons />
        </div>
      </div>

      <label className="mt-8 block text-[#75716b]">
        Comment
        <textarea
          placeholder="What are your thoughts?"
          className="mt-1 h-28 w-full rounded-lg border border-[#dad6d1] bg-white p-3"
        />
      </label>
      <div className="flex justify-end">
        <button onClick={() => setShowModal(true)} className="cursor-pointer rounded-full bg-[#26231e] px-8 py-3 text-white">
          Send
        </button>
      </div>

      <CommentList />

      {showModal && <AuthModal onClose={() => setShowModal(false)} />}
    </>
  );
}

export default ArticleActions;
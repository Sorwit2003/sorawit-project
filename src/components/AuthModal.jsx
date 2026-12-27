import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

function AuthModal({ onClose }) {
  return (
    <AlertDialog open onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent className="bg-[#f9f8f6] p-8">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-2xl font-semibold">
            Create an account to continue
          </AlertDialogTitle>
          <AlertDialogDescription>
            กรุณาเข้าสู่ระบบก่อนกดไลก์หรือแสดงความคิดเห็น
          </AlertDialogDescription>
        </AlertDialogHeader>

        <button className="rounded-full bg-[#26231e] px-8 py-3 text-white">
          Create account
        </button>
        <p className="text-center text-sm">
          Already have an account? <a href="#" className="underline">Log in</a>
        </p>
        <AlertDialogCancel className="w-full rounded-full">ปิด</AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default AuthModal;
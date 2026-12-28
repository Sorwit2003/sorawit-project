import { useState } from "react";
import { toast } from "sonner";
import AuthField from "../components/AuthField";
import { checkPassword, changePassword } from "../lib/auth";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const empty = { current: "", next: "", confirm: "" };

function ResetPasswordPage() {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    let message = "";
    if (!checkPassword(form.current)) message = "Current password ไม่ถูกต้อง";
    else if (form.next.length < 8) message = "New password ต้องมีอย่างน้อย 8 ตัว";
    else if (form.next !== form.confirm) message = "รหัสผ่านใหม่ไม่ตรงกัน";
    setError(message);
    if (!message) setOpen(true);
  }

  function confirmReset() {
    changePassword(form.next);
    setOpen(false);
    setForm(empty);
    toast.success("เปลี่ยนรหัสผ่านเรียบร้อยแล้ว");
  }

  const field = (key, label) => (
    <AuthField label={label} type="password" placeholder={label} value={form[key]}
      onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
  );

  return (
    <>
      <form onSubmit={handleSubmit}>
        {field("current", "Current password")}
        {field("next", "New password")}
        {field("confirm", "Confirm new password")}
        {error && <p className="mb-4 text-red-600">{error}</p>}
        <button className="cursor-pointer rounded-full bg-[#26231e] px-8 py-3 text-white">Reset password</button>
      </form>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset password</AlertDialogTitle>
            <AlertDialogDescription>Do you want to reset your password?</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmReset}>Reset</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export default ResetPasswordPage;
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// สไตล์ที่ใช้ซ้ำ
export const dark = "cursor-pointer rounded-full bg-[#26231e] px-7 py-2.5 text-white";
export const light = "cursor-pointer rounded-full border border-[#75716b] bg-white px-7 py-2.5";
export const input = "rounded-lg border border-[#dad6d1] bg-white px-4 py-2";

// โครงหน้า: หัวข้อ + ปุ่มด้านขวา + เนื้อหา
export function Page({ title, actions, children }) {
  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dad6d1] px-6 py-5">
        <h1 className="text-xl font-semibold">{title}</h1>
        <div className="flex gap-2">{actions}</div>
      </header>
      <div className="p-6 md:p-10">{children}</div>
    </>
  );
}

// กล่องยืนยันก่อนทำรายการ
export function Confirm({ open, title, text, action, onConfirm, onClose }) {
  return (
    <AlertDialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{text}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>{action}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
// ย่อรูปก่อนเก็บ เพื่อไม่ให้ localStorage เต็ม
export async function shrink(file, width) {
  const img = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = Math.min(width, img.width);
  canvas.height = (img.height * canvas.width) / img.width;
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.8);
}

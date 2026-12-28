import { User } from "lucide-react";

function Avatar({ src, className = "size-10" }) {
  return src ? (
    <img src={src} alt="รูปโปรไฟล์" className={`${className} rounded-full object-cover`} />
  ) : (
    <span className={`${className} flex items-center justify-center rounded-full bg-[#75716b] text-white`}>
      <User className="size-1/2" />
    </span>
  );
}

export default Avatar;
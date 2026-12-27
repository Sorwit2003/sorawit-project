function ShareButtons() {
  const url = encodeURIComponent(window.location.href);

const socials = [
  { name: "Facebook", label: "f", color: "bg-[#1877f2]", href: `https://www.facebook.com/sorawit.mahamadaree.3/=${url}` },
  { name: "LinkedIn", label: "in", color: "bg-[#0a66c2]", href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
  { name: "Twitter", label: "X", color: "bg-[#55acee]", href: `https://twitter.com/intent/tweet?url=${url}` },
];
  return (
    <div className="flex justify-center gap-2">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={social.name}
          className={`flex size-12 items-center justify-center rounded-full text-xl font-bold text-white ${social.color}`}
        >
          {social.label}
        </a>
      ))}
    </div>
  );
}

export default ShareButtons;
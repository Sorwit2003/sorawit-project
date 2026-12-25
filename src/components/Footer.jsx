function Footer() {
    return (
      <footer className="flex flex-col items-center gap-6 bg-[#efeeeb] px-6 py-10 md:flex-row md:justify-between md:px-28 md:py-14">
        <div className="flex items-center gap-4">
          <span>Get in touch</span>
          {["in", "gh", "G"].map((name) => (
            <span key={name} className="flex size-7 items-center justify-center rounded-full bg-[#43403b] text-xs text-white">
              {name}
            </span>
          ))}
        </div>
        <a href="/" className="font-medium underline">Home page</a>
      </footer>
    );
  }
  
  export default Footer;
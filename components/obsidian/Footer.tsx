export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0E0E0D] border-t border-[#1E1E1C] py-14">
      <div className="max-w-[1440px] mx-auto px-8 md:px-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">

          {/* Wordmark */}
          <div className="flex flex-col leading-none select-none">
            <span
              className="font-serif font-light text-[#F9F6F2]/80 tracking-[0.38em]"
              style={{ fontSize: "1rem" }}
            >
              OBSIDIAN
            </span>
            <span
              className="font-sans font-medium text-[#B89A6A] tracking-[0.44em] uppercase -mt-0.5"
              style={{ fontSize: "0.5rem" }}
            >
              ESTATES
            </span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {[
              "Privacy Policy",
              "Terms of Service",
              "Cookie Policy",
              "RICS Compliant",
            ].map((link) => (
              <a
                key={link}
                href="#"
                className="font-sans font-light text-[#7A7670] hover:text-[#F9F6F2]/60 transition-colors duration-300 tracking-[0.14em] uppercase"
                style={{ fontSize: "0.58rem" }}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Legal */}
          <p
            className="font-sans font-light text-[#7A7670]/50 leading-relaxed"
            style={{ fontSize: "0.58rem", letterSpacing: "0.06em" }}
          >
            © {year} Obsidian Estates Ltd. All rights reserved.
            <br />
            Registered in England & Wales No. 08943121
          </p>
        </div>
      </div>
    </footer>
  );
}

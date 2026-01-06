import { useState, useEffect } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Scroll listener
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["home", "menu", "contact"];
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActive(id);
          }
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* LOGO */}
          <div
            onClick={() => scrollTo("home")}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img src={logo} alt="logo" className="w-10" />
            <span className="text-white font-bold text-lg">
              Twist-O-Pasta
            </span>
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-10">
            {["home", "menu", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className={`capitalize transition ${
                  active === item
                    ? "text-orange-500"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}

            <a
              href="https://wa.me/916377314402"
              className="bg-orange-600 hover:bg-orange-700 px-6 py-2 rounded-full text-white font-medium transition"
            >
              Order Now
            </a>
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="md:hidden bg-black/95 backdrop-blur-md px-6 pb-6">
            <nav className="flex flex-col gap-4 text-white/90">
              {["home", "menu", "contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item)}
                  className={`capitalize text-left ${
                    active === item ? "text-orange-500" : ""
                  }`}
                >
                  {item}
                </button>
              ))}

              <a
                href="https://wa.me/916377314402"
                className="bg-orange-600 px-6 py-3 rounded-full text-center text-white font-medium"
                onClick={() => setOpen(false)}
              >
                Order Now
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* STICKY ORDER BUTTON */}
      <a
        href="https://wa.me/916377314402"
        className="fixed bottom-6 right-6 z-50 bg-orange-600 hover:bg-orange-700 text-white px-6 py-4 rounded-full shadow-2xl transition md:hidden"
      >
        Order Now
      </a>
    </>
  );
}

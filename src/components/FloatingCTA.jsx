import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";

// Pill that follows the visitor once they leave the hero, and steps aside
// when the contact section is already on screen.
const FloatingCTA = () => {
  const lenis = useLenis();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.8;
      const contact = document.getElementById("contact");
      const contactInView =
        contact && contact.getBoundingClientRect().top < window.innerHeight * 0.6;
      setVisible(pastHero && !contactInView);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const goToForm = () => {
    const target = document.getElementById("project-form");
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -40, duration: 1.6 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={goToForm}
      aria-label="Start a project"
      className={`fixed z-40 bottom-5 right-5 md:bottom-8 md:right-10 flex items-center gap-3 px-5 py-3 md:px-6 md:py-4 rounded-full bg-black text-white text-sm md:text-base uppercase tracking-widest font-light shadow-lg transition-all duration-500 hover:bg-gold hover:text-black ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"
      }`}
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex w-full h-full rounded-full bg-gold opacity-75 animate-ping" />
        <span className="relative inline-flex rounded-full size-2 bg-gold" />
      </span>
      Start a project
    </button>
  );
};

export default FloatingCTA;

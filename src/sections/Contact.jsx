import { useGSAP } from "@gsap/react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import Marquee from "../components/Marquee";
import { socials, email } from "../constants";
import gsap from "gsap";
import ProjectForm from "../components/ProjectForm";

const Contact = () => {
  const text = `Still running your business on spreadsheets?
    Need a website or system that matches your size?
    Tell me what you need. I reply within 24 hours.`;
  const items = [
    "business systems",
    "websites & online stores",
    "dashboards",
    "automation",
    "available for projects",
  ];
  useGSAP(() => {
    gsap.from(".social-link", {
      y: 100,
      opacity: 0,
      delay: 0.5,
      duration: 1,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: {
        trigger: ".social-link",
      },
    });
  }, []);
  return (
    <section
      id="contact"
      className="flex flex-col justify-between min-h-screen bg-black"
    >
      <div>
        <AnimatedHeaderSection
          subTitle={"Available for new projects"}
          title={"Contact"}
          text={text}
          textColor={"text-white"}
          withScrollTrigger={true}
        />
        <div className="flex px-6 md:px-10 font-light text-white uppercase lg:text-[32px] text-[26px] leading-none mb-10">
          <div className="flex flex-col w-full gap-10">
            <div className="normal-case">
              <ProjectForm />
            </div>
            <a
              className="social-link group"
              href={`mailto:${email}?subject=${encodeURIComponent("Free 30-min call")}&body=${encodeURIComponent("Hi Abdelrahman, I'd like to book the free 30-minute call.\n\nBest times for me:\nMy timezone:\n")}`}
            >
              <h2>Book a free 30-min call ↗</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <p className="text-xl normal-case md:text-2xl lg:text-3xl text-white/70 group-hover:text-white transition-colors">
                No pitch. We look at how your team works and what is worth building.
              </p>
            </a>
            <a
              className="social-link group"
              href={`mailto:${email}?subject=${encodeURIComponent("New project")}`}
            >
              <h2>E-mail ↗</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <p className="text-xl normal-case break-all md:text-2xl lg:text-3xl text-white/70 group-hover:text-white transition-colors">
                {email}
              </p>
            </a>
            <a
              className="social-link group"
              href="https://www.linkedin.com/in/abdelrhman-mounier-b62426369/"
              target="_blank"
              rel="noreferrer"
            >
              <h2>LinkedIn ↗</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <p className="text-xl normal-case md:text-2xl lg:text-3xl text-white/70 group-hover:text-white transition-colors">
                Send me your project or the problem you want solved.
              </p>
            </a>
            <div className="social-link">
              <h2>Location</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <p className="text-xl normal-case md:text-2xl lg:text-3xl">
                Remote · working with clients worldwide
              </p>
            </div>
            <div className="social-link">
              <h2>Social Media</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <div className="flex flex-wrap gap-2">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs leading-loose tracking-widest uppercase md:text-sm hover:text-white/80 transition-colors duration-200"
                  >
                    {"{ "}
                    {social.name}
                    {" }"}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Marquee items={items} className="text-white bg-transparent" />
    </section>
  );
};

export default Contact;

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";

const steps = [
  {
    title: "Free 30-min call",
    text: "You show me how your team works today. I tell you honestly what to build, what to skip, and what it would cost.",
  },
  {
    title: "Clear plan & fixed quote",
    text: "A written scope with screens, timeline and price before anything starts. No surprises later.",
  },
  {
    title: "Build with weekly demos",
    text: "Every week you open a live link and click through the real thing, not slides.",
  },
  {
    title: "Launch & support",
    text: "I move your data in, train your team, and stay on call after launch.",
  },
];

const Process = () => {
  const text = `No black box. You see the system working
    from the first week, and you know
    the price before we start.`;

  useGSAP(() => {
    gsap.from(".process-step", {
      y: 60,
      opacity: 0,
      duration: 0.9,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: { trigger: "#process-steps", start: "top 80%" },
    });
  }, []);

  return (
    <section id="process" className="flex flex-col pb-24">
      <AnimatedHeaderSection
        subTitle={"How we work together"}
        title={"Process"}
        text={text}
        textColor={"text-black"}
        withScrollTrigger={true}
      />
      <div
        id="process-steps"
        className="grid gap-px px-6 md:px-10 sm:grid-cols-2 lg:grid-cols-4"
      >
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex flex-col gap-4 py-8 border-t-2 border-black process-step sm:pr-8"
          >
            <span className="text-sm tracking-widest text-black/50">
              0{index + 1}
            </span>
            <h3 className="text-2xl leading-tight uppercase lg:text-[28px]">
              {step.title}
            </h3>
            <p className="text-lg font-light leading-relaxed text-black/70">
              {step.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;

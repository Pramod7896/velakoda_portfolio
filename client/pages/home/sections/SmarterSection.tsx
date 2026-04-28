import testimonialsBg from "@/assets/images/testomonials_bg.svg";
import mobileImage from "@/assets/images/mobile_image.svg";
import {
  BadgeCheck,
  Boxes,
  Languages,
  MessageSquareText,
  Scale,
  ShieldCheck,
} from "lucide-react";

export function SmarterSection() {
  return (
    <section
      id="smarter"
      className="relative h-full w-full snap-start overflow-hidden bg-white"
    >
      <img
        src={testimonialsBg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
        aria-hidden="true"
        loading="lazy"
      />

      <div className="container relative z-10 mx-auto flex h-full flex-col justify-center px-4 py-10 sm:py-12">
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Why Choose <span className="text-amber-500">VelaKoda</span>
        </h2>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
          <div className="flex flex-col gap-10">
            {[
              {
                title: "Privacy and Security",
                desc: "Built on secure, reliable infrastructure to safeguard your data. Strong controls ensure your information stays private and protected.",
                Icon: ShieldCheck,
              },
              {
                title: "Multilingual AI",
                desc: "Communicate effortlessly across languages. AI understands and responds globally.",
                Icon: Languages,
              },
              {
                title: "Monitor Conversations",
                desc: "Gain insights into user behavior and intent. Track performance to improve every interaction.",
                Icon: MessageSquareText,
              },
            ].map(({ title, desc, Icon }) => (
              <div key={title} className="text-center">
                <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-slate-600">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          <div className="order-first flex justify-center lg:order-none">
            <img
              src={mobileImage}
              alt="VelaKoda mobile app"
              className="w-[260px] drop-shadow-sm sm:w-[320px] lg:w-[360px]"
              loading="lazy"
            />
          </div>

          <div className="flex flex-col gap-10">
            {[
              {
                title: "Accurate Answers",
                desc: "Understands context to deliver precise responses. Clear, relevant, and meaningful every time.",
                Icon: BadgeCheck,
              },
              {
                title: "Scalable",
                desc: "Built to handle growing user demands seamlessly. Reliable performance at any scale.",
                Icon: Scale,
              },
              {
                title: "Multiple AI Models",
                desc: "Choose the model that fits your needs. Flexible options like GPT, Claude, and more.",
                Icon: Boxes,
              },
            ].map(({ title, desc, Icon }) => (
              <div key={title} className="text-center">
                <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-slate-600">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/button";
import heroSectionBg from "@/assets/logo/hero_section_1.0.svg";
import { MessageSquareText, Search } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative h-full w-full snap-start overflow-hidden bg-white"
    >
      <img
        src={heroSectionBg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
        aria-hidden="true"
        loading="eager"
      />

      <div className="container relative z-10 mx-auto flex h-full items-center px-4 py-10 sm:py-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2">
          <div className="max-w-xl">
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Connect, chat, and explore with{" "}
              <span className="text-amber-500">VelaKoda</span>!
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-slate-700 sm:text-base">
              One platform to connect your data, chat with AI, and uncover
              insights.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                asChild
                className="bg-amber-500 text-white hover:bg-amber-500/90"
              >
                <a href="/login">Start Free</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="bg-white/70 backdrop-blur-sm"
              >
                <a href="#how-it-works">See How it Works</a>
              </Button>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="relative mx-auto h-[280px] w-full max-w-xl sm:h-[340px] lg:h-[420px]"
          >
            {/* <div className="absolute left-5 top-8 rounded-xl border bg-white/75 p-4 shadow-sm backdrop-blur-sm">
              <p className="text-xs font-medium text-slate-600">
                Accuracy rate
              </p>
              <p className="mt-1 text-2xl font-semibold text-amber-600">
                100%
              </p>
            </div> */}

            {/* <div className="absolute bottom-10 left-6 flex items-center gap-2 rounded-full border bg-white/75 px-4 py-2 shadow-sm backdrop-blur-sm">
              <Search className="h-4 w-4 text-slate-500" />
              <span className="text-xs text-slate-600">
                Ask anything you want...
              </span>
            </div>

            <div className="absolute bottom-20 right-6 max-w-[280px] rounded-xl border bg-white/75 p-3 shadow-sm backdrop-blur-sm">
              <div className="flex items-start gap-2">
                <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-white">
                  <MessageSquareText className="h-3.5 w-3.5" />
                </div>
                <p className="text-xs leading-relaxed text-slate-700">
                  Chat across multiple AI models, securely.
                </p>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import velakodaWorks from "@/assets/images/velakoda_works.svg";
import { Check } from "lucide-react";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="h-full w-full snap-start bg-white">
      <div className="container mx-auto flex h-full flex-col justify-center px-4 py-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative flex justify-center lg:justify-start">
            <img
              src={velakodaWorks}
              alt="Upload workspace"
              className="w-full max-w-2xl"
              loading="lazy"
            />
          </div>

          <div>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Get Started in <span className="text-amber-500">3 Simple Steps</span>
            </h2>

            <Card className="mt-6 border border-slate-200/80 bg-white shadow-sm">
              <CardContent className="p-6">
                <ol className="space-y-6">
                  {[
                    {
                      step: "Step 1",
                      title: "Upload Your Data",
                      desc: "Add documents or links to create your knowledge base. Start with the content you want your AI to understand.",
                    },
                    {
                      step: "Step 2",
                      title: "Train with your Content",
                      desc: "Let VelaKoda process and learn from your data. Enable context-aware, intelligent responses.",
                    },
                    {
                      step: "Step 3",
                      title: "Ask & Get Answers",
                      desc: "Chat with your AI to get instant, accurate insights. Powered by your data, in real time.",
                    },
                  ].map((item) => (
                    <li key={item.step} className="flex gap-4">
                      <div className="relative flex flex-col items-center">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-white">
                          <Check className="h-4 w-4" />
                        </div>
                        {item.step !== "Step 3" ? (
                          <div className="mt-2 h-full w-px bg-slate-200" />
                        ) : null}
                      </div>
                      <div className="pt-0.5">
                        <p className="text-xs font-medium text-slate-500">
                          {item.step}
                        </p>
                        <p className="text-sm font-semibold text-slate-900">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            <div className="mt-6">
              <Button
                asChild
                variant="outline"
                className="border-amber-500 bg-white px-10 text-slate-900 hover:bg-amber-50"
              >
                <a href="#pricing">Get Started</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

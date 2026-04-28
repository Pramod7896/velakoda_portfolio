import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useMemo, useState } from "react";

export function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlanName, setSelectedPlanName] = useState<string>(
    "Professional Plan",
  );

  const plans = useMemo(
    () => [
      {
        name: "Starter Plan",
        blurb: "Small websites & startups",
        product: "VelaKoda Online",
        priceMonthly: 29,
        priceYearly: 290,
        included: [
          "Web-based access",
          "Basic chatbot functionality",
          "Limited customization",
        ],
        featured: false,
      },
      {
        name: "Professional Plan",
        blurb: "Tech teams & API integrations",
        product: "VelaKoda Connect",
        priceMonthly: 49,
        priceYearly: 490,
        included: [
          "All Online features",
          "Full API access",
          "Integration with external tools",
        ],
        featured: true,
      },
      {
        name: "Enterprize Plan",
        blurb: "Global & Personal Environment",
        product: "VelaKoda Cloud",
        priceMonthly: 99,
        priceYearly: 990,
        included: [
          "Fully support for Personal & Global Mode",
          "Local data storage",
          "Sync when online",
        ],
        featured: false,
      },
    ],
    [],
  );

  return (
    <section id="pricing" className="h-full w-full snap-start bg-white">
      <div className="container mx-auto flex h-full flex-col justify-center px-4 py-10">
        <div>
          <div>
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Choose a <span className="text-amber-500">Pricing Plan</span> that
              Grows with you
            </h2>
          </div>

          <div className="mt-5 flex justify-center">
            <div className="flex w-fit rounded-full border bg-white p-1 shadow-sm">
              <button
                type="button"
                aria-pressed={billing === "monthly"}
                onClick={() => setBilling("monthly")}
                className={[
                  "rounded-full px-4 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2",
                  billing === "monthly"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900",
                ].join(" ")}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={billing === "yearly"}
                onClick={() => setBilling("yearly")}
                className={[
                  "rounded-full px-4 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2",
                  billing === "yearly"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900",
                ].join(" ")}
              >
                Yearly
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const price =
              billing === "monthly" ? plan.priceMonthly : plan.priceYearly;
            const period = billing === "monthly" ? "month" : "year";
            const isSelected = selectedPlanName === plan.name;

            return (
              <Card
                key={plan.name}
                className={[
                  "group relative cursor-pointer overflow-hidden rounded-2xl shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(199,157,7)] focus-visible:ring-offset-2",
                  isSelected
                    ? "border-2 border-[rgb(199,157,7)]"
                    : "border border-slate-200/80 hover:border-[rgb(199,157,7)]",
                ].join(" ")}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => setSelectedPlanName(plan.name)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedPlanName(plan.name);
                  }
                }}
              >
                <div
                  className={[
                    "p-6 transition-colors duration-200",
                    isSelected
                      ? "bg-gradient-to-b from-[rgb(199,157,7)] to-[#6b5600] text-white"
                      : "bg-white text-slate-900",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p
                        className={[
                          "text-sm font-semibold",
                          isSelected ? "text-white" : "text-slate-900",
                        ].join(" ")}
                      >
                        {plan.name}
                      </p>
                      <p
                        className={[
                          "mt-1 text-xs",
                          isSelected ? "text-white/80" : "text-slate-600",
                        ].join(" ")}
                      >
                        {plan.blurb}
                      </p>
                    </div>

                    {plan.featured ? (
                      <span
                        className={[
                          "rounded-full px-3 py-1 text-[10px] font-semibold ring-1",
                          isSelected
                            ? "bg-white/15 text-white ring-white/25"
                            : "bg-slate-100 text-slate-700 ring-slate-200",
                        ].join(" ")}
                      >
                        Recommended
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-5 flex items-baseline gap-1">
                    <span
                      className={[
                        "text-3xl font-semibold",
                        isSelected ? "text-white" : "text-slate-900",
                      ].join(" ")}
                    >
                      ${price}
                    </span>
                    <span
                      className={[
                        "text-xs",
                        isSelected ? "text-white/80" : "text-slate-600",
                      ].join(" ")}
                    >
                      /{period}
                    </span>
                  </div>
                  <p
                    className={[
                      "mt-1 text-xs",
                      isSelected ? "text-white/80" : "text-slate-600",
                    ].join(" ")}
                  >
                    {plan.product}
                  </p>
                </div>

                <CardContent className="p-6">
                  <p className="text-sm font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4">
                    What Included
                  </p>
                  <ul className="mt-3 space-y-2 text-xs text-slate-700">
                    {plan.included.map((line) => (
                      <li key={line} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={[
                      "mt-6 w-full transition-colors",
                      isSelected
                        ? "bg-[rgb(199,157,7)] text-white hover:bg-[rgb(199,157,7)]/90"
                        : "bg-slate-100 text-slate-900 hover:bg-slate-200",
                    ].join(" ")}
                    variant="secondary"
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

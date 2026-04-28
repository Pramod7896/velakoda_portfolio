import { Card, CardContent } from "@/components/ui/card";
import velakodaMetrix from "@/assets/images/velakoda_metrix.svg";
import { ShieldCheck, Upload, UserRound } from "lucide-react";

export function StatisticsSection() {
  return (
    <section
      id="statistics"
      className="relative h-full w-full snap-start overflow-hidden bg-white"
    >
      <img
        src={velakodaMetrix}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
        aria-hidden="true"
        loading="lazy"
      />

      <div className="container relative z-10 mx-auto flex h-full flex-col justify-start px-4 py-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Real-Time <span className="text-amber-500">VelaKoda Metrics</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              Live insights into performance, engagement, and customer
              satisfaction.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { value: "15M +", label: "User Logins", Icon: UserRound },
                { value: "100 %", label: "Secured", Icon: ShieldCheck },
                { value: "20M +", label: "Knowledge Uploaded", Icon: Upload },
              ].map(({ value, label, Icon }) => (
                <Card
                  key={label}
                  className="relative overflow-hidden rounded-xl border border-slate-300/70 bg-white/25 shadow-sm backdrop-blur-[2px]"
                >
                  <CardContent className="p-6">
                    <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[rgb(199,157,7)] bg-white/80 text-[rgb(199,157,7)] shadow-sm">
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                      {value}
                    </p>
                    <p className="mt-3 text-xs font-medium text-slate-700">
                      {label}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* <div className="flex justify-center lg:justify-end">
            <div className="h-[280px] w-full max-w-xl overflow-hidden rounded-2xl border border-[rgb(199,157,7)] shadow-[0_18px_50px_rgba(15,23,42,0.10)] sm:h-[340px] lg:h-[420px]">
              <img
                src={velakodaMetrix}
                alt="VelaKoda metrics"
                className="h-full w-full object-cover object-center"
                loading="lazy"
              />
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}

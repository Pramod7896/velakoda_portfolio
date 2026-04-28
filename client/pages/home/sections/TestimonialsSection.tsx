import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import testimonialsBg from "@/assets/images/testomonials_bg.svg";
import testimonial1 from "@/assets/images/Testinomial1.svg";

export function TestimonialsSection() {
  const [testimonialApi, setTestimonialApi] = useState<CarouselApi>();
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [testimonialCount, setTestimonialCount] = useState(0);

  const testimonials = useMemo(
    () => [
      {
        name: "Michael Lee",
        rating: 4,
        quote:
          "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        image: testimonial1,
      },
      {
        name: "Aarav Sharma",
        rating: 5,
        quote:
          "VelaKoda helped our team find answers faster and keep everything organized. The experience feels smooth, reliable, and built for real work.",
        image: testimonial1,
      },
      {
        name: "Sophia Patel",
        rating: 5,
        quote:
          "The UI is clean and the responses are accurate. Uploading documents and getting quick summaries has become part of our daily workflow.",
        image: testimonial1,
      },
    ],
    [],
  );

  useEffect(() => {
    if (!testimonialApi) return;

    const update = () => {
      setTestimonialIndex(testimonialApi.selectedScrollSnap());
      setTestimonialCount(testimonialApi.scrollSnapList().length);
    };

    update();
    testimonialApi.on("select", update);
    testimonialApi.on("reInit", update);
    return () => {
      testimonialApi.off("select", update);
      testimonialApi.off("reInit", update);
    };
  }, [testimonialApi]);

  return (
    <section
      id="testimonials"
      className="relative h-full w-full snap-start overflow-hidden bg-white"
    >
      <img
        src={testimonialsBg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
        aria-hidden="true"
        loading="lazy"
      />

      <div className="container relative z-10 mx-auto flex h-full flex-col justify-start px-4 py-10">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:gap-14">
          <div className="flex h-full flex-col">
            <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Testimonials
            </h2>
            <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Check out our{" "}
              <span className="text-[rgb(199,157,7)]">Customer Stories!</span>
            </h2>

            <div className="mt-8 w-full max-w-2xl">
              <Carousel
                setApi={setTestimonialApi}
                opts={{ align: "start", loop: true }}
              >
                <CarouselContent>
                  {testimonials.map((t) => (
                    <CarouselItem key={t.name}>
                      <div className="min-h-[200px] rounded-2xl border border-slate-300/70 bg-white/30 p-6 shadow-sm backdrop-blur-[2px] sm:min-h-[220px]">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={[
                                "h-4 w-4",
                                i < t.rating
                                  ? "fill-[rgb(199,157,7)] text-[rgb(199,157,7)]"
                                  : "text-slate-300",
                              ].join(" ")}
                            />
                          ))}
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-slate-600">
                          {t.quote}
                        </p>

                        <p className="mt-5 text-sm font-semibold text-slate-900">
                          {t.name}
                        </p>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>

              <div className="mt-4 flex items-center justify-center gap-2">
                {Array.from({ length: testimonialCount }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to testimonial ${i + 1}`}
                    onClick={() => testimonialApi?.scrollTo(i)}
                    className={[
                      "h-2 w-2 rounded-full transition-colors",
                      i === testimonialIndex
                        ? "bg-[rgb(199,157,7)]"
                        : "bg-slate-200 hover:bg-slate-300",
                    ].join(" ")}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex h-full items-start justify-center lg:justify-end">
            <div className="relative w-full max-w-xl">
              <div className="h-[280px] w-full overflow-hidden rounded-2xl border-2 border-[rgb(199,157,7)] bg-white/35 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.10)] backdrop-blur-[2px] sm:h-[340px] lg:h-[420px]">
                <img
                  src={testimonials[testimonialIndex]?.image}
                  alt="Testimonial"
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-slate-900 px-8 py-2 text-sm font-semibold text-white shadow-sm">
                {testimonials[testimonialIndex]?.name}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

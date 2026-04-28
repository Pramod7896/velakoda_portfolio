import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import contactBg from "@/assets/images/contact_bg.svg";

export function ContactSection() {
  return (
    <section id="contact" className="h-full w-full snap-start bg-white">
      <div className="relative h-full overflow-hidden bg-white">
        <div className="relative h-full w-full">
          <img
            src={contactBg}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
            aria-hidden="true"
            loading="lazy"
          />

          <div className="absolute inset-0">
            <div className="container mx-auto flex h-full flex-col justify-center px-4 py-10 sm:py-12">
              <div className="mx-auto w-full max-w-5xl">
                <div className="text-center">
                  <h2 className="text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                    Contact <span className="text-amber-500">Us</span>
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    For more information sign in with VelaKoda
                  </p>
                </div>

                <div className="mt-8 flex justify-center lg:justify-end">
                  <form
                    className="w-full max-w-xl rounded-2xl border border-amber-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Input placeholder="Enter Your full name" />
                      <Input placeholder="Enter your email address" />
                    </div>

                    <div className="mt-4">
                      <Input placeholder="Your Subject" />
                    </div>

                    <div className="mt-4">
                      <Textarea
                        placeholder="Write here your message..."
                        className="min-h-[120px] resize-none"
                      />
                    </div>

                    <div className="mt-6 flex justify-center">
                      <Button
                        type="submit"
                        className="w-full max-w-xs bg-slate-700 text-white hover:bg-slate-800"
                      >
                        Send Message
                      </Button>
                    </div>
                  </form>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

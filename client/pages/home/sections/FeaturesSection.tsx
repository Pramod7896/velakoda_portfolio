import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import folder3d from "@/assets/images/3DFolder.svg";
import folderStack from "@/assets/images/folderStack.svg";
import inputBox from "@/assets/images/InputBox.svg";
import chatImg from "@/assets/images/chat_img.svg";
import searchFolder from "@/assets/images/searchFolder.svg";

export function FeaturesSection() {
  return (
    <section id="features" className="h-full w-full snap-start bg-white">
      <div className="container mx-auto flex h-full flex-col justify-center px-4 py-10">
        <h2 className="text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Your AI Workspace—<span className="text-amber-500">All in One Place</span>
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Connect your data, chat with AI, and turn information into action—seamlessly.
        </p>

        <div className="mt-8 grid gap-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-amber-200 shadow-sm">
              <div className="flex h-full flex-col">
                <CardHeader className="pb-4">
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Chat with VelaKoda — Instant Answers, Anytime.
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-600">
                    Begin a fresh conversation to explore ideas, ask questions,
                    or start a new task without affecting your previous chats.
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto flex items-end justify-end">
                  <img
                    src={inputBox}
                    alt="Chat input"
                    className="w-full max-w-lg"
                    loading="lazy"
                  />
                </CardContent>
              </div>
            </Card>

            <Card className="border border-slate-200/80 shadow-sm">
              <div className="flex h-full flex-col">
                <div className="p-6 pb-0">
                  <div className="flex justify-center">
                    <img
                      src={folder3d}
                      alt=""
                      className="h-28 w-auto sm:h-32"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="mt-auto p-6 pt-4">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Your Training Data, Organized.
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    View all uploaded training data, generated summaries, and
                    activity logs. Stay organized with everything tracked and
                    accessible in one place.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border border-slate-200/80 shadow-sm">
              <div className="flex h-full flex-col">
                <div className="p-6 pb-0">
                  <h3 className="text-sm font-semibold text-slate-900">
                    All Your Knowledge. One Place.
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Store and organize your documents and links effortlessly.
                    Access everything you need, anytime you need it.
                  </p>
                </div>
                <div className="mt-auto p-6 pt-4">
                  <img
                    src={searchFolder}
                    alt=""
                    className="mx-auto h-32 w-auto"
                    loading="lazy"
                  />
                </div>
              </div>
            </Card>

            <Card className="border border-slate-200/80 shadow-sm">
              <div className="flex h-full flex-col">
                <div className="p-6 pb-0">
                  <img
                    src={folderStack}
                    alt=""
                    className="mx-auto h-32 w-auto"
                    loading="lazy"
                  />
                </div>
                <div className="mt-auto p-6 pt-4">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Learning Space—Summarize Documents Instantly.
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Upload files and links to generate quick, clear summaries.
                    Access and manage everything in one secure place.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="border border-slate-200/80 shadow-sm">
              <div className="flex h-full flex-col">
                <div className="p-6 pb-0">
                  <h3 className="text-sm font-semibold text-slate-900">
                    One Chat, Multiple AI Models.
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Seamlessly switch between models for smarter, more accurate
                    responses. Get the best results—every time.
                  </p>
                </div>
                <div className="mt-auto p-6 pt-4">
                  <img
                    src={chatImg}
                    alt=""
                    className="ml-auto h-40 w-auto"
                    loading="lazy"
                  />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Bot, BrainCircuit, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  description: string;
}

export default function AuthLayout({
  children,
  title,
  description,
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-dvh bg-[#101116] text-white">
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-white/10 bg-[#171820] p-12 lg:flex">
        <div className="absolute -left-32 top-32 size-96 rounded-full bg-violet-600/10 blur-[100px]" />
        <div className="absolute -bottom-40 right-0 size-96 rounded-full bg-blue-600/10 blur-[100px]" />

        <div className="relative flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-xl bg-violet-600">
            <Bot size={23} />
          </div>
          <span className="text-xl font-bold">Neura</span>
        </div>

        <div className="relative max-w-lg">
          <div className="mb-7 grid size-16 place-items-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-400">
            <BrainCircuit size={34} />
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight">
            Your ideas.
            <br />
            Your intelligence.
            <br />
            <span className="text-violet-400">One workspace.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-gray-400">
            Explore ideas, build applications, understand complex concepts,
            and work smarter with your AI assistant.
          </p>
        </div>

        <div className="relative flex items-center gap-2 text-xs text-gray-500">
          <Sparkles size={14} className="text-violet-400" />
          Your AI-powered workspace
        </div>
      </section>

      <section className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-9 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-xl bg-violet-600">
                <Bot size={23} />
              </div>
              <span className="text-xl font-bold">Neura</span>
            </div>
          </div>

          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          <p className="mt-3 text-sm leading-6 text-gray-400">
            {description}
          </p>

          <div className="mt-8">{children}</div>
        </div>
      </section>
    </div>
  );
}
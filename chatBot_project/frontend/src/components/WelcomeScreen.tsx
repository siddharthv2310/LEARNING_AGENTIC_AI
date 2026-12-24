import {
  Code2,
  Lightbulb,
  BookOpen,
  BrainCircuit,
} from "lucide-react";

interface WelcomeScreenProps {
  onSuggestion: (text: string) => void;
}

const suggestions = [
  {
    icon: BookOpen,
    title: "Learn something new",
    description: "Understand complex topics step by step.",
    prompt: "Teach me something interesting about artificial intelligence.",
  },
  {
    icon: Code2,
    title: "Write and debug code",
    description: "Build applications and solve coding problems.",
    prompt: "Help me write and debug production-quality TypeScript code.",
  },
  {
    icon: BrainCircuit,
    title: "Explore AI",
    description: "Understand LLMs, RAG and AI agents.",
    prompt: "Explain how RAG works in a production AI application.",
  },
  {
    icon: Lightbulb,
    title: "Brainstorm ideas",
    description: "Turn your ideas into practical projects.",
    prompt: "Give me ideas for an advanced AI application.",
  },
];

export default function WelcomeScreen({
  onSuggestion,
}: WelcomeScreenProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-12">
      <div className="mb-7 flex justify-center">
        <div className="grid size-16 place-items-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-400 shadow-lg shadow-violet-950/20">
          <BrainCircuit size={32} />
        </div>
      </div>

      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          What can I help you with?
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-gray-400">
          Your intelligent AI assistant. Ask questions, explore ideas,
          develop applications and learn something new.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {suggestions.map(({ icon: Icon, title, description, prompt }) => (
          <button
            key={title}
            onClick={() => onSuggestion(prompt)}
            className="group rounded-2xl border border-white/10 bg-[#191a23] p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-violet-500/50 hover:bg-[#20212d]"
          >
            <div className="mb-4 grid size-10 place-items-center rounded-xl bg-violet-500/10 text-violet-400 transition group-hover:bg-violet-500/20">
              <Icon size={20} />
            </div>

            <h3 className="text-sm font-semibold text-gray-100">
              {title}
            </h3>
            <p className="mt-2 text-xs leading-6 text-gray-500">
              {description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
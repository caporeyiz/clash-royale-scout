import { Card, CardBody, CardHeader } from "./ui/Card";
import { ClipboardList } from "lucide-react";

export function PrepNotes({ notes }: { notes: string[] }) {
  return (
    <Card glow="purple">
      <CardHeader
        icon={<ClipboardList size={16} />}
        title="Preparation Notes"
        subtitle="Generated from engine output. Numbers are quoted verbatim from the payload."
      />
      <CardBody>
        <ol className="space-y-3">
          {notes.map((n, i) => (
            <li key={n} className="flex gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-purple/10 font-mono text-[10px] font-bold text-accent-purple">
                {i + 1}
              </span>
              <p className="text-[13px] leading-relaxed text-text-secondary">
                {n}
              </p>
            </li>
          ))}
        </ol>
      </CardBody>
    </Card>
  );
}

import { ChevronDown } from "lucide-react";
import type { Faq } from "@/types";

type FaqGroup = {
  category: string;
  items: Faq[];
};

function headingId(category: string, index: number) {
  const slug = category
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, "-")
    .replace(/^-|-$/g, "");
  return `faq-group-${index}-${slug}`;
}

export function FaqList({ groups }: { groups: FaqGroup[] }) {
  return (
    <div className="space-y-9">
      {groups.map((group, index) => (
        <section key={group.category} aria-labelledby={headingId(group.category, index)}>
          <h2 id={headingId(group.category, index)} className="font-heading text-xl font-semibold">
            {group.category}
          </h2>
          <div className="mt-4 space-y-3">
            {group.items.map((faq) => (
              <details
                key={faq.id}
                className="surface group p-5 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {faq.question}
                  <ChevronDown
                    className="size-4 shrink-0 text-brand-emerald transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

import { summary } from "@/mock/mock";
import { mergeClassNames } from "@/lib/utils";

export default function ProductSummary() {
  return (
    <section
      aria-label="Zusammenfassung"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {summary.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-border bg-card p-5 shadow-sm"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-medium text-muted-foreground">
              {item.label}
            </p>
            <span
              className={mergeClassNames(
                "flex size-10 shrink-0 items-center justify-center rounded-xl",
                item.iconStyle,
              )}
            >
              <item.icon className="size-5" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-4 text-3xl font-semibold tracking-tight">
            {item.value}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {item.description}
          </p>
        </div>
      ))}
    </section>
  );
}

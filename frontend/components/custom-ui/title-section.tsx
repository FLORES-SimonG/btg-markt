import { LayoutDashboard } from "lucide-react";

export default function TitleSection() {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
      <div>
        <p className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
          <LayoutDashboard className="size-4" aria-hidden="true" />
          Übersicht
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          MHD-Dashboard
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Behalten Sie die Haltbarkeit Ihrer Produkte im Blick.
        </p>
      </div>
    </div>
  );
}

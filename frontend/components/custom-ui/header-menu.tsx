import { ShoppingBasket } from "lucide-react";

export default function HeaderMenu() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-700 text-white">
            <ShoppingBasket className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold tracking-tight">BTG Markt</p>
            <p className="text-xs text-muted-foreground">MHD-Verwaltung</p>
          </div>
        </div>
      </div>
    </header>
  );
}

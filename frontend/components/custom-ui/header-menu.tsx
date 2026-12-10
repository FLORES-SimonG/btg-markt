import { ShoppingBasket } from "lucide-react";
import LogoMarkt from "./logo-markt";

export default function HeaderMenu() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <LogoMarkt />
      </div>
    </header>
  );
}

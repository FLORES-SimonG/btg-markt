import HeaderMenu from "@/components/custom-ui/header-menu";
import ProductSummary from "@/components/custom-ui/product-summary";
import ProductTable from "@/components/custom-ui/product-table";
import TitleSection from "@/components/custom-ui/title-section";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-zinc-50 text-foreground dark:bg-background">
      <HeaderMenu />

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <TitleSection />

        <ProductSummary />

        <ProductTable />
      </main>
    </div>
  );
}

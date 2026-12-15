import { type Product } from "@/lib/get-all-products";
import { cn } from "@/lib/utils";
import { statusStylesCheck } from "@/mock/mock";
import { CheckCircle2 } from "lucide-react";

interface ProductTableProps {
  data: Product[] | undefined;
}

export function ProductTable({ data }: ProductTableProps) {
  return (
    <section
      id="chargen"
      className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-semibold">Chargen im Überblick</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Beispielbestand nach Mindesthaltbarkeitsdatum sortiert.
          </p>
        </div>
        <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          {data?.length ?? 0} Chargen
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-175 text-left text-sm">
          <thead className="bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-5 py-3 font-medium sm:px-6">
                Produkt
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Charge
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                MHD
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Menge
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data?.map((product) => (
              <tr
                key={product.id}
                className="transition-colors hover:bg-muted/30"
              >
                <td className="px-5 py-4 sm:px-6">
                  <p className="font-medium">{product.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {product.category}
                  </p>
                </td>
                <td className="px-5 py-4 text-muted-foreground">
                  {product.name}
                </td>
                <td className="px-5 py-4">
                  {new Date(product.expiry ?? "").toLocaleDateString()}
                </td>
                <td className="px-5 py-4 text-muted-foreground">
                  {product.quantity}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-1 text-xs font-medium",
                      product.expiry && statusStylesCheck(product.expiry),
                    )}
                  >
                    {new Date(product.expiry ?? "").toLocaleDateString()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-start gap-2 border-t border-border px-5 py-4 text-xs text-muted-foreground sm:px-6">
        <CheckCircle2
          className="mt-0.5 size-4 shrink-0 text-emerald-700 dark:text-emerald-400"
          aria-hidden="true"
        />
        <p>
          „Bald“ bedeutet: MHD innerhalb der nächsten 7 Tage nach dem
          Beispiel-Stichtag.
        </p>
      </div>
    </section>
  );
}

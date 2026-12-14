import ProductSummary from "../custom-ui/product-summary";
import { getAllProducts } from "@/lib/get-all-products";
import { ProductTable } from "../custom-ui/product-table";

export default async function ProductInformation() {
  const data = await getAllProducts();
  return (
    <>
      <ProductSummary />
      <ProductTable data={data} />
    </>
  );
}

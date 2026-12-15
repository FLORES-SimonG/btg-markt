export const FOOD_CATEGORY_CODES = {
  Bakery: "bakery",
  Greengrocery: "greengrocery",
  Meats: "meats",
  MilkProducts: "milkProducts",
} as const;

export type FoodCategory =
  (typeof FOOD_CATEGORY_CODES)[keyof typeof FOOD_CATEGORY_CODES];

export interface Product {
  id: string;
  name: string;
  category: FoodCategory;
  batch: string;
  expiry?: Date;
  quantity: number;
}

export async function getAllProducts(): Promise<Product[] | undefined> {
  const url = "https://btg-markt-fork.vercel.app/products";
  const response = await fetch(url);
  const data = (await response.json()) as Product[] | undefined;
  return data;
}

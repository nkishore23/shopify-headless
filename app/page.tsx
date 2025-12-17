

import { getProducts } from "@/lib/query/products";

export default async function Home() {
  const products = await getProducts();

  console.log(products);

  return (
    <></>
  );

}
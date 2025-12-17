const SHOPIFY_URL = `https://${process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN}/api/2025-10/graphql.json`;
const TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN!;

export async function shopifyFetch(query: string, variables = {}) {

  try {
    const response = await fetch(SHOPIFY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    });

    const json = await response.json();
    console.log("Shopify Data:", json);

    if (json.ok) {
      console.error("GraphQL Errors:", json.errors);
      throw new Error("Shopify GraphQL Error");
    }

    return json.data;

  } catch (err) {
    console.log(err);
    return null
  } finally {
    console.log('fetced');
  }
}
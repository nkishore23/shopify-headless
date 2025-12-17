
import { shopifyFetch } from "../shopify";

export async function getProducts() {
    const query = `
        {
            products(first: 10) {
                edges {
                node {
                    title
                    priceRange {
                    maxVariantPrice {
                        amount
                        currencyCode
                    }
                    minVariantPrice {
                        amount
                        currencyCode
                    }
                    }
                    images(first: 10) {
                    edges {
                        node {
                        url(transform: {preferredContentType: WEBP})
                        }
                    }
                    }
                }
                }
            }
        }
    `;


    const data = await shopifyFetch(query);
    // 🔒 SAFETY: always return array
    return data?.products?.edges ?? [];
}
import { shopifyFetch } from "../shopify";



export async function LogoFetch() {
    const query = `
    {
        shop {
            name
            brand {
                logo {
                    alt
                    image {
                    url(transform: {preferredContentType: WEBP})
                    altText
                    }
                }
            }
        }
    }`;


    const data = await shopifyFetch(query);
    console.log(data);
    // 🔒 SAFETY: always return array
    return data?.shop ?? [];
}
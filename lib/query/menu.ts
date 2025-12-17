

import { shopifyFetch } from "../shopify";

export async function MenuFetch() {
    const query = `
        {
            menu(handle: "main-menu") {
                items {
                    id
                    title
                    url
                    items {
                    id
                        title
                        url
                        items {
                        id
                            title
                            url
                        }
                    }
                }
            }
        }
    `;

    const data = await shopifyFetch(query);
    return data?.menu ?? [];
}
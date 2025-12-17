
import Link from "next/link";
import { MenuFetch } from "@/lib/query/menu";

export default async function Menu() {
    const menu = await MenuFetch();

    console.log(menu);

    return (
        <>
            {
                menu?.items?.map((item: MenuItem) => (
                    <Link key={item.id} href={item.url}>
                        {item.title}
                    </Link>
                ))
            }
        </>
    )

}

interface MenuItem {
    id: string;
    title: string;
    url: string;
    items?: MenuItem[];
}
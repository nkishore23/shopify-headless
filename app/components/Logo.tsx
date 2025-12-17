

import Link from "next/link";

import { LogoFetch } from "@/lib/query/logo";

export default async function Logo() {
    const logoData = await LogoFetch();

    console.log(logoData)


    return (
        <Link href="/">
            {
                logoData?.name
            }
        </Link>
    )
}
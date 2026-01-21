"use client";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "./ui/button";
import { LucideChevronLeft, LucideChevronRight } from "lucide-react";

export const TicketPagination = ({ currentPage, totalPages, limit }: { currentPage: number, totalPages: number, limit: number }) => {

    const searchParams = useSearchParams();
    const pathName = usePathname();
    const router = useRouter();


    useEffect(() => {
        handlePage(currentPage)
    }, [])

    const handlePage = async (page: number) => {
        const newSearchParams = new URLSearchParams(await searchParams);
        newSearchParams.set("page", page.toString());
        newSearchParams.set("limit", limit.toString());
        router.replace(`${pathName}/?${newSearchParams.toString()}`);
    }


    return (
        <div className="flex items-center justify-center gap-2">
            <Button variant="ghost" onClick={() => handlePage(currentPage - 1)} disabled={currentPage === 1}><LucideChevronLeft /></Button>
            <span className="text-sm font-bold">{currentPage} de {totalPages}</span>
            <Button variant="ghost" onClick={() => handlePage(currentPage + 1)} disabled={currentPage === totalPages}><LucideChevronRight /></Button>
        </div>
    )
}
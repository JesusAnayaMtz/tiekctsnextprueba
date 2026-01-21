"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { usePathname, useSearchParams, useRouter } from "next/navigation";

export function TicketFilter({ status }: { status?: string }) {

    const searchParams = useSearchParams();
    const pathName = usePathname();
    const router = useRouter();

    const handleStatus = (status: string = "ALL") => {
        const newSearchParams = new URLSearchParams(searchParams);

        if (status === "ALL") {
            newSearchParams.delete("status");
        } else {
            newSearchParams.set("status", status.toString());
        }

        newSearchParams.set("page", "1");
        newSearchParams.set("limit", "2");

        router.replace(`${pathName}/?${newSearchParams.toString()}`);
    }

    return (
        <div>
            <Tabs value={status} onValueChange={handleStatus} className="w-[400px]">
                <TabsList>
                    <TabsTrigger value="ALL">Todos</TabsTrigger>
                    <TabsTrigger value="TODO">Todo</TabsTrigger>
                    <TabsTrigger value="IN_PROGRESS">En Proceso</TabsTrigger>
                    <TabsTrigger value="REJECTED">Rechazados</TabsTrigger>
                    <TabsTrigger value="DONE">Cerrados</TabsTrigger>
                </TabsList>
            </Tabs>
        </div>
    )
}
import { Button } from "@/components/ui/button";
import { LucidePlusCircle } from "lucide-react";
import { Ticket } from "./tickets.interface";
import { TicketCard } from "@/components/ticket-card";
import { getTickets } from "./tickets.api";
import Link from "next/link";
import { TicketPagination } from "@/components/ticket-pagination";
import { TicketFilter } from "@/components/ticket-filter";

export default async function TicketsPage({ searchParams }: { searchParams: Promise<{ page: string, limit: string, status: string }> }) {

    const page = Number((await searchParams).page) || 1;
    const limit = Number((await searchParams).limit) || 2;
    const status = (await searchParams).status;

    const { tickets, totalPages } = await getTickets(page, limit, status);

    return (
        <div className="max-w-screen-lg mx-auto p-8">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold">Tickets</h1>
                <Button asChild>
                    <Link href="/tickets/new">
                        Agregar Nuevo Ticket<LucidePlusCircle />
                    </Link>
                </Button>
            </header>

            <div className="mb-8">
                <TicketFilter status={status} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {tickets.map((ticket) => (
                    <TicketCard key={ticket.id} ticket={ticket} />
                ))}
            </div>

            <div>
                <TicketPagination currentPage={page} totalPages={totalPages} limit={limit} />
            </div>
        </div>


    );
}

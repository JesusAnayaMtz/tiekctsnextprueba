
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TicketForm } from "@/components/ticket-form";
import { Ticket } from "../tickets.interface";
import { getTicketById } from "../tickets.api";

export default async function NewTicketPage({ params }: { params: { id: string } }) {

    const id = (await params)?.id

    let data: { ticket: Ticket } | undefined;

    if (id) {
        data = await getTicketById(id)
    }


    return (
        <div className="max-w-screen-md mx-auto p-8">
            <Card>
                <CardHeader>
                    <CardTitle>{id ? "Editar Ticket" : "Nuevo Ticket"}</CardTitle>
                </CardHeader>
                <CardContent>
                    <TicketForm ticket={data?.ticket} />
                </CardContent>
            </Card>
        </div>
    )
}
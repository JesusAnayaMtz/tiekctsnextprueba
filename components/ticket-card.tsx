'use client'
import { Ticket, TicketStatus } from "@/app/tickets/tickets.interface"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "./ui/badge"
import { LucideTrash } from "lucide-react"
import { Button } from "./ui/button"
import { deleteTicket } from "@/app/tickets/tickets.api"
import { showToast } from "nextjs-toast-notify"
import { revalidate } from "@/lib/actions"
import Link from "next/link"
import { MouseEvent } from "react"

const ticketStatusColor = {
    TODO: "default",
    IN_PROGRESS: "secondary",
    DONE: "success",
    REJECTED: "destructive"
} as const

const ticketStatusLabel = (status: TicketStatus): "default" | "secondary" | "success" | "destructive" | "success" => {
    return ticketStatusColor[status]
}

const ticketStatusText = (status: TicketStatus): string => {
    switch (status) {
        case "TODO":
            return "Por hacer"
        case "IN_PROGRESS":
            return "En progreso"
        case "DONE":
            return "Completado"
        case "REJECTED":
            return "Rechazado"
        default:
            return "Sin Estado"
    }
}



export function TicketCard({ ticket }: { ticket: Ticket }) {

    const hanldeDelete = async (event: MouseEvent<HTMLButtonElement>) => {

        try {
            event.preventDefault()
            await deleteTicket(ticket.id)

            await revalidate("/tickets")

            showToast.success("¡Ticket eliminado con éxito!", {
                duration: 4000,
                progress: true,
                position: "bottom-center",
                transition: "slideInUp",
                icon: '',
                sound: true,
            });


        } catch (error) {
            showToast.error("¡Error al eliminar el ticket!", {
                duration: 4000,
                progress: true,
                position: "bottom-center",
                transition: "slideInUp",
                icon: '',
                sound: true,
            });
        }


    }

    return (
        <Link href={`/tickets/${ticket.id}/edit`}>
            <Card>
                <CardHeader>
                    <CardTitle className="flex justify-between items-center">{ticket.title}<Button onClick={(e) => hanldeDelete(e)} size="sm" variant="ghost"><LucideTrash className="text-red-500" /></Button></CardTitle>
                    <CardDescription>{ticket.description || "No hay descripción"}</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Estado: </p><Badge variant={ticketStatusLabel(ticket.status)}>{ticketStatusText(ticket.status)}</Badge>
                </CardContent>
                <CardFooter>
                    <p className="font-bold text-xs text-muted-foreground">Asignado a: {ticket.assignedTo}</p>
                </CardFooter>
            </Card>
        </Link>
    )
}
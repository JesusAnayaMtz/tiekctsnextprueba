"use client";


import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { SubmitHandler, useForm } from "react-hook-form"
import { useRouter } from "next/navigation";
import { Ticket, TicketStatus } from "@/app/tickets/tickets.interface"
import { createTicket, updateTicket } from "@/app/tickets/tickets.api";
import { showToast } from "nextjs-toast-notify";
import { revalidate } from "@/lib/actions";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface Inputs {
    title: string;
    description: string;
    status: TicketStatus;
    assignedTo: string;
}

export const TicketForm = ({ ticket }: { ticket?: Ticket }) => {



    const router = useRouter()
    const {
        register,
        handleSubmit,
        setValue
    } = useForm<Inputs>({
        defaultValues: {
            title: ticket?.title || "",
            description: ticket?.description || "",
            status: ticket?.status || "TODO",
            assignedTo: ticket?.assignedTo || ""
        }
    })

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        try {

            let response: any;

            if (ticket?.id) {
                response = await updateTicket(ticket.id, data)
            } else {
                response = await createTicket(data)
            }

            showToast.success("¡La operación se realizó con éxito!", {

                duration: 4000,
                progress: true,
                position: "top-center",
                transition: "bounceIn",
                icon: '',
                sound: true,
            });

            router.back()
            revalidate("/tickets")

        } catch (error) {
            showToast.error("Error al crear el ticket", {
                duration: 4000,
                progress: true,
                position: "top-center",
                transition: "bounceIn",
                icon: '',
                sound: true,
            });

        }
    }

    const handleChange = (status: string) => {
        setValue("status", status as TicketStatus)
    }

    return (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
                <Label htmlFor="title" className="block mb-2">Titulo</Label>
                <Input {...register("title", { required: true })} id="title" name="title" />
            </div>
            <div>
                <Label htmlFor="description" className="block mb-2">Descripción</Label>
                <Textarea {...register("description", { required: true })} placeholder="Escribe la descripción del ticket" />
            </div>
            <div>
                <Label htmlFor="status" className="block mb-2">Estado</Label>
                <Select defaultValue={ticket?.status} onValueChange={handleChange}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Seleccione un estado" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="TODO">Todo</SelectItem>
                        <SelectItem value="IN_PROGRESS">EN Proceso</SelectItem>
                        <SelectItem value="DONE">Completado</SelectItem>
                        <SelectItem value="REJECTED">Rechazado</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <Label htmlFor="assignedTo" className="block mb-2">Asignado a</Label>
                <Input {...register("assignedTo", { required: true })} id="assignedTo" name="assignedTo" placeholder="Escribe el nombre del usuario" />
            </div>
            <div className="flex gap-2 justify-between">
                <Button type="submit" className="w-1/2" variant="default">{ticket?.id ? "Actualizar" : "Crear"}</Button>
                <Button type="button" className="w-1/2" variant="destructive" onClick={() => router.back()}>Cancelar</Button>
            </div>
        </form>
    )
}
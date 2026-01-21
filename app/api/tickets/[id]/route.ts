import { prisma } from "@/lib/db"
import { ticketSchema } from "@/lib/schemas/ticket.schema";
import { NextRequest, NextResponse } from "next/server"
import z from "zod";

interface Params {
    params: Promise<{ id: string }>

}

export async function GET(_: any, { params }: Params) {
    try {

        const { id } = await params;

        const ticket = await prisma.ticket.findUnique({ where: { id } })

        if (!ticket) {
            return NextResponse.json({ error: "Ticket no encontrado" }, { status: 404 })
        }
        return NextResponse.json({ ticket }, { status: 200 })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}

export async function PUT(request: NextRequest, { params }: Params) {
    try {

        const { id } = await params;

        const ticket = await prisma.ticket.findUnique({ where: { id } })

        if (!ticket) {
            return NextResponse.json({ error: "Ticket no encontrado" }, { status: 404 })
        }

        const body = await request.json();

        const ticketValidated = ticketSchema.parse(body);

        const ticketUpdated = await prisma.ticket.update({
            where: { id },
            data: ticketValidated
        })
        return NextResponse.json({ ticketUpdated }, { status: 200 })
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues }, { status: 400 })
        }
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}

export async function DELETE(_: NextRequest, { params }: Params) {
    try {

        const { id } = await params;

        const ticket = await prisma.ticket.findUnique({ where: { id } })

        if (!ticket) {
            return NextResponse.json({ error: "Ticket no encontrado" }, { status: 404 })
        }


        const ticketDeleted = await prisma.ticket.delete({
            where: { id },
        })
        return NextResponse.json({ message: "Ticket eliminado correctamente" }, { status: 200 })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
import { TicketStatus } from "@/app/tickets/tickets.interface";
import { prisma } from "@/lib/db";
import { ticketSchema } from "@/lib/schemas/ticket.schema";
import { count } from "console";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

export async function GET(request: NextRequest) {



    try {

        const url = await request.url;
        const { searchParams } = new URL(url);

        const page = Number(searchParams.get("page")) || 1
        const limit = Number(searchParams.get("limit")) || 2
        const status = searchParams.get("status") as TicketStatus | undefined;

        const count = await prisma.ticket.count({
            where: {
                status: status || undefined
            }
        });

        const totalPages = Math.ceil(count / limit);

        const tickets = await prisma.ticket.findMany(
            {
                skip: (page - 1) * limit,
                take: limit,
                orderBy: {
                    createdAt: "desc"
                },
                where: {
                    status: status || undefined
                }
            }
        );
        return NextResponse.json({ tickets, totalPages }, { status: 200 })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const ticketValidated = ticketSchema.parse(body);

        const ticket = await prisma.ticket.create({ data: ticketValidated });
        return NextResponse.json({ message: "Ticket creado exitosamente", ticket }, { status: 201 })
    } catch (error: any) {

        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues }, { status: 400 })
        }
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}

import { Ticket, TicketForm } from "./tickets.interface";

const URL = process.env.NEXT_PUBLIC_API_URL;

export const getTickets = async (page: number, limit: number, status?: string): Promise<{ tickets: Ticket[], totalPages: number }> => {
    try {

        let url = `${URL}/tickets?page=${page}&limit=${limit}`;

        if (status) {
            url += `&status=${status}`;
        }

        const response = await fetch(url);
        const { tickets, totalPages } = await response.json();
        return { tickets, totalPages };
    } catch (error: any) {
        throw new Error("Error al obtener los tickets", error.message)
    }
}

export const createTicket = async (ticket: TicketForm): Promise<TicketForm | { message: string }> => {
    try {
        const response = await fetch(`${URL}/tickets`, {
            body: JSON.stringify(ticket),
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
        });
        const ticketData = await response.json();
        return ticketData;
    } catch (error: any) {
        throw new Error("Error al crear el ticket", error.message)
    }
}

export const deleteTicket = async (id: string): Promise<{ message: string }> => {
    try {
        const response = await fetch(`${URL}/tickets/${id}`, {
            method: "DELETE",
        });
        const ticketData = await response.json();
        return ticketData;
    } catch (error: any) {
        throw new Error("Error al eliminar el ticket", error.message)
    }
}

export const getTicketById = async (id: string): Promise<{ ticket: Ticket }> => {
    try {
        const response = await fetch(`${URL}/tickets/${id}`);
        const ticketData = await response.json();
        return ticketData;
    } catch (error: any) {
        throw new Error("Error al obtener el ticket", error.message)
    }
}

export const updateTicket = async (id: string, ticket: TicketForm): Promise<TicketForm | { message: string }> => {
    try {
        const response = await fetch(`${URL}/tickets/${id}`, {
            body: JSON.stringify(ticket),
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
        });
        const ticketData = await response.json();
        return ticketData;
    } catch (error: any) {
        throw new Error("Error al actualizar el ticket", error.message)
    }
}
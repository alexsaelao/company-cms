"use client";

import { useState } from "react";
import { DataTable } from "@/components/shared/DataTable";
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Plus, Mail, Pencil, Trash, MessageSquare } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ContactMessage {
    id: string;
    subject: string;
    sender: string;
    email: string;
    status: 'new' | 'read' | 'replied';
    date: string;
}

const mockMessages: ContactMessage[] = [
    { id: '1', subject: 'Inquiry about Services', sender: 'John Doe', email: 'john@example.com', status: 'new', date: '2023-11-15' },
    { id: '2', subject: 'Partnership Opportunity', sender: 'Jane Smith', email: 'jane@business.com', status: 'read', date: '2023-11-14' },
    { id: '3', subject: 'Support Request', sender: 'Mike Ross', email: 'mike@client.com', status: 'replied', date: '2023-11-12' },
];

export default function ContactPage() {
    const [data] = useState<ContactMessage[]>(mockMessages);

    const columns: ColumnDef<ContactMessage>[] = [
        {
            accessorKey: "subject",
            header: "Subject",
            cell: ({ row }) => (
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded bg-muted flex items-center justify-center">
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <span className="font-medium">{row.getValue("subject")}</span>
                </div>
            )
        },
        {
            accessorKey: "sender",
            header: "Sender",
            cell: ({ row }) => (
                <div className="flex flex-col">
                    <span className="text-sm font-medium">{row.getValue("sender")}</span>
                    <span className="text-xs text-muted-foreground">{row.original.email}</span>
                </div>
            )
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.getValue("status") as string;
                return (
                    <Badge variant={status === "new" ? "destructive" : status === "replied" ? "default" : "secondary"}>
                        {status}
                    </Badge>
                );
            },
        },
        {
            accessorKey: "date",
            header: "Date",
        },
        {
            id: "actions",
            cell: ({ row }) => {
                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>
                                <Mail className="mr-2 h-4 w-4" /> View Message
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                                <Trash className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            },
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Contact Messages</h1>
                    <p className="text-muted-foreground">Manage incoming inquiries.</p>
                </div>
                <Button variant="outline">
                    Export CSV
                </Button>
            </div>

            <DataTable columns={columns} data={data} searchKey="subject" />
        </div>
    );
}

"use client";

import { useState } from "react";
import { DataTable } from "@/components/shared/DataTable";
import { ColumnDef } from "@tanstack/react-table";
import { User } from "@/types";
import { mockUsers } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { MoreHorizontal, Plus, Shield, ShieldCheck, Mail } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function UsersPage() {
    const [activeTab, setActiveTab] = useState<"users" | "roles">("users");

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Users & Permissions</h1>
                    <p className="text-muted-foreground">Manage system access and roles.</p>
                </div>
                <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
                    <Button
                        variant={activeTab === 'users' ? 'secondary' : 'ghost'}
                        size="sm"
                        onClick={() => setActiveTab('users')}
                    >
                        Users
                    </Button>
                    <Button
                        variant={activeTab === 'roles' ? 'secondary' : 'ghost'}
                        size="sm"
                        onClick={() => setActiveTab('roles')}
                    >
                        Roles & Permissions
                    </Button>
                </div>
            </div>

            {activeTab === 'users' ? <UsersTab /> : <RolesTab />}
        </div>
    );
}

function UsersTab() {
    const [data, setData] = useState<User[]>(mockUsers);

    const columns: ColumnDef<User>[] = [
        {
            accessorKey: "name",
            header: "User",
            cell: ({ row }) => {
                const user = row.original;
                return (
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                            <span className="font-medium">{user.name}</span>
                            <span className="text-xs text-muted-foreground">{user.email}</span>
                        </div>
                    </div>
                )
            }
        },
        {
            accessorKey: "role",
            header: "Role",
            cell: ({ row }) => {
                const role = row.getValue("role") as string;
                return (
                    <div className="flex items-center gap-2">
                        {role === 'admin' ? <ShieldCheck className="h-4 w-4 text-primary" /> : <Shield className="h-4 w-4 text-muted-foreground" />}
                        <span className="capitalize">{role}</span>
                    </div>
                );
            }
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.getValue("status") as string;
                return (
                    <Badge variant={status === "active" ? "default" : "secondary"}>
                        {status}
                    </Badge>
                );
            },
        },
        {
            id: "actions",
            cell: ({ row }) => {
                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>Edit User</DropdownMenuItem>
                            <DropdownMenuItem>Reset Password</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">Deactivate</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )
            }
        }
    ];

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>All Users</CardTitle>
                    <CardDescription>
                        Manage who has access to the platform.
                    </CardDescription>
                </div>
                <CreateUserDialog />
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={data} searchKey="name" />
            </CardContent>
        </Card>
    )
}

function CreateUserDialog() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add User
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add New User</DialogTitle>
                    <DialogDescription>
                        Create a new user account and assign a role.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="John Doe" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="john@example.com" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="role">Role</Label>
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="admin">Admin</SelectItem>
                                <SelectItem value="editor">Editor</SelectItem>
                                <SelectItem value="viewer">Viewer</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button type="submit">Send Invitation</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

function RolesTab() {
    const permissions = [
        "dashboard.view",
        "users.manage",
        "content.create",
        "content.publish",
        "content.delete",
        "settings.edit"
    ];

    const roles = ["Admin", "Editor", "Viewer"];

    // Mock matrix
    const matrix: Record<string, boolean[]> = {
        "Admin": [true, true, true, true, true, true],
        "Editor": [true, false, true, true, false, false],
        "Viewer": [true, false, false, false, false, false]
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Permission Matrix</CardTitle>
                <CardDescription>
                    Define what each role can do in the system.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="border rounded-md">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 text-muted-foreground font-medium">
                            <tr>
                                <th className="p-3">Permission</th>
                                {roles.map(role => (
                                    <th key={role} className="p-3 text-center">{role}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {permissions.map((perm, idx) => (
                                <tr key={perm} className="border-t">
                                    <td className="p-3 font-mono text-xs">{perm}</td>
                                    {roles.map(role => (
                                        <td key={`${role}-${perm}`} className="p-3 text-center">
                                            <div className="flex justify-center">
                                                <Checkbox
                                                    checked={matrix[role][idx]}
                                                    disabled={role === 'Admin'} // Admin always has full access
                                                />
                                            </div>
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    )
}

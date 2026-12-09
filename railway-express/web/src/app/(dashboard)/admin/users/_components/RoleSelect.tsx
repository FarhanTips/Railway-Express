"use client";

import { useState } from "react";

type Role = "passenger" | "operator" | "admin";

const roles: Role[] = ["passenger", "operator", "admin"];

export default function RoleSelect({
    userId,
    userRole,
}: {
    userId: string;
    userRole: Role;
}) {
    const [role, setRole] = useState<Role>(userRole);

    const handleChangeUserRole = (id: string, newRole: Role) => {
        // TODO: call the update user role API here
        console.log("Change user role:", id, newRole);

        setRole(newRole);
    };

    return (
        <select
            value={role}
            onChange={(event) =>
                handleChangeUserRole(userId, event.target.value as Role)
            }
            aria-label="Change user role"
            className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm capitalize transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
            {roles.map((role) => (
                <option key={role} value={role}>
                    {role}
                </option>
            ))}
        </select>
    );
}

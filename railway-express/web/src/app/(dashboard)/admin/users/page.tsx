import { getAllUsers } from "@/lib/api-fetch/users";
import RoleSelect from "./_components/RoleSelect";

type Role = "passenger" | "operator" | "admin";

type ApiUser = {
    _id: string;
    name: string;
    email: string;
    userRole: Role;
    createdAt: string;
};

const roleStyles: Record<Role, string> = {
    passenger: "border-sky-200 bg-sky-50 text-sky-700",
    operator: "border-amber-200 bg-amber-50 text-amber-700",
    admin: "border-violet-200 bg-violet-50 text-violet-700",
};

const AllUsersPage = async () => {
    const allUsers = await getAllUsers();

    console.log(allUsers);

    const users: ApiUser[] = allUsers.data ?? [];

    return (
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight">All Users</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    View all registered users and change their roles.
                </p>
            </div>

            <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-sm">
                        <thead className="border-b bg-muted/50 text-xs tracking-wide text-muted-foreground uppercase">
                            <tr>
                                <th className="px-4 py-3 font-medium">User Name</th>
                                <th className="px-4 py-3 font-medium">Email</th>
                                <th className="px-4 py-3 font-medium">Registered</th>
                                <th className="px-4 py-3 font-medium">Role</th>
                                <th className="px-4 py-3 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {users.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-4 py-12 text-center text-muted-foreground"
                                    >
                                        No users found.
                                    </td>
                                </tr>
                            ) : (
                                users.map((user) => (
                                    <tr
                                        key={String(user._id)}
                                        className="transition-colors hover:bg-muted/40"
                                    >
                                        <td className="px-4 py-3 font-medium">
                                            {user.name}
                                        </td>
                                        <td className="px-4 py-3 text-muted-foreground">
                                            {user.email}
                                        </td>
                                        <td className="px-4 py-3 text-muted-foreground">
                                            {new Date(
                                                user.createdAt
                                            ).toLocaleDateString("en-US", {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${roleStyles[user.userRole]}`}
                                            >
                                                {user.userRole}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <RoleSelect
                                                userId={String(user._id)}
                                                userRole={user.userRole}
                                            />
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AllUsersPage;

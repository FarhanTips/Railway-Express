

import { requireRole } from "@/lib/core/server";

const PassengerLayout = async ({ children }: { children: React.ReactNode }) => {
    await requireRole("passenger");
    return children;
};

export default PassengerLayout;


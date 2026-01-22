import { PrismaClient } from "../generated/index.js";
import { ActivityAction } from "../types/activity.types.js";
export declare class ActivityLogRepository {
    private prisma;
    constructor(prisma: PrismaClient);
    create(data: {
        userId: string;
        action: ActivityAction;
        description: string;
    }): Promise<{
        id: number;
        user_id: string;
        action: string;
        description: string | null;
        created_at: Date;
    }>;
}
//# sourceMappingURL=activity-log.repository.d.ts.map

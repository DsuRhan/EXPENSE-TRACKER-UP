export declare class AuthService {
    private activityLogService;
    constructor();
    registerUser(data: any): Promise<{
        id: string;
        full_name: string;
        email: string;
        profile: {
            username: string;
        } | null;
    }>;
    loginUser(data: any): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
            fullName: string;
            role: import("../generated/index.js").$Enums.UserRole;
        };
    }>;
}
//# sourceMappingURL=auth.service.d.ts.map

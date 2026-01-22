import { UserService } from "../services/user.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
export class UserController {
    userService;
    constructor() {
        this.userService = new UserService();
    }
    updateProfile = asyncHandler(async (req, res) => {
        const userId = req.user?.id;
        if (!userId)
            throw new Error("Unauthorized");
        if (process.env.NODE_ENV === "development") {
            console.log("[user] updateProfile called from", req.ip || req.hostname, "userId:", userId, "body:", req.body);
        }
        const updatedUser = await this.userService.updateProfile(userId, req.body);
        if (process.env.NODE_ENV === "development") {
            try {
                console.log(`[user] profile updated id=${updatedUser.id} email=${updatedUser.email} userId=${userId}`);
            }
            catch (_) { }
        }
        res.status(200).json({
            success: true,
            message: "Operation success",
            data: updatedUser
        });
    });
}
//# sourceMappingURL=user.controller.js.map

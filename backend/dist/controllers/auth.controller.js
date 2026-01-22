import { asyncHandler } from "../utils/asyncHandler.js";
import { AuthService } from "../services/auth.service.js";
export class AuthController {
    authService;
    constructor() {
        this.authService = new AuthService();
    }
    register = asyncHandler(async (req, res) => {
        if (process.env.NODE_ENV === "development") {
            const { email } = req.body || {};
            // Never log plaintext passwords — show email and redact password here
            console.log("[auth] register called from", req.ip || req.hostname, "email:", email, "password: [REDACTED]");
        }
        const newUser = await this.authService.registerUser(req.body);
        // --- LOG END ---
        if (process.env.NODE_ENV === "development") {
            try {
                console.log(`[auth] registered id=${newUser.id} email=${newUser.email}`);
            }
            catch (_) { }
        }
        res.status(201).json({
            success: true,
            message: "Operation success",
            data: newUser
        });
    });
    login = asyncHandler(async (req, res) => {
        if (process.env.NODE_ENV === "development") {
            const { email } = req.body || {};
            // Never log plaintext passwords — show email and redact password here
            console.log("[auth] login called from", req.ip || req.hostname, "email:", email, "password: [REDACTED]");
        }
        // Kita pakai versi HEAD (loginResult & Operation success)
        const loginResult = await this.authService.loginUser(req.body);
        // --- LOG END ---
        if (process.env.NODE_ENV === "development") {
            try {
                // Asumsi loginResult punya properti user atau token
                const userId = loginResult.user?.id || "unknown";
                console.log(`[auth] login success for userId=${userId}`);
            }
            catch (_) { }
        }
        res.status(200).json({
            success: true,
            message: "Operation success",
            data: loginResult
        });
    });
    me = asyncHandler(async (req, res) => {
        // --- LOG START ---
        // Syntax A protection logic
        const user = req.user;
        if (!user)
            throw new Error("Unauthorized");
        if (process.env.NODE_ENV === "development") {
            console.log("[auth] me called from", req.ip || req.hostname, "userId:", user.id);
        }
        // Tidak ada service call khusus karena data sudah ada di req.user (dari middleware)
        // --- LOG END ---
        if (process.env.NODE_ENV === "development") {
            console.log(`[auth] me returned for userId=${user.id}`);
        }
        res.status(200).json({
            success: true,
            message: "Operation success",
            data: user
        });
    });
}
//# sourceMappingURL=auth.controller.js.map

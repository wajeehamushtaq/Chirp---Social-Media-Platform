import type { IAuthService } from "@chirp/proto";
import { validateSessionToken } from "../../middleware/auth";
import { getCurrentUser, loginUser, registerUser } from "../../services/auth.service";
import { toProtoTimestamp } from "../../services/utils";
import {
	createTraceId
   } from "../../middleware/tracing";
   
   import {
	logger
   } from "../../logger";
   

export const authHandler: IAuthService = {
	async register(request) {
		try {
			const result = await registerUser({
				email: request.email,
				username: request.username,
				displayName: request.displayName,
				password: request.password,
			});

			return {
				success: true,
				userId: result.userId,
				sessionToken: result.sessionToken,
			};
		} catch (error) {
			return {
				success: false,
				userId: "",
				sessionToken: "",
				error: error instanceof Error ? error.message : "Registration failed",
			};
		}
	},

	async login(request) {
		const traceId=createTraceId();


		logger().info({
			traceId,
			handler:"login",
			email:request.email
		});
		try {
			const result = await loginUser({
				email: request.email,
				password: request.password,
			});

			logger().info({
				traceId,
				handler:"login",
				success:true
			});

			return {
				success: true,
				userId: result.userId,
				sessionToken: result.sessionToken,
			};
		} catch (error) {
			logger().error({
				traceId,
				handler:"login",
				error:error instanceof Error
				  ? error.message
				  : "unknown"
			});
			return {
				success: false,
				userId: "",
				sessionToken: "",
				error: error instanceof Error ? error.message : "Login failed",
			};
		}
	},

	async logout(_request) {
		// With JWT, logout is handled client-side by removing the token
		return { success: true };
	},

	async getCurrentUser(request) {
		try {
			const auth = validateSessionToken(request.sessionToken);
			const user = await getCurrentUser(auth.userId);

			return {
				id: user.id,
				email: user.email,
				username: user.username,
				displayName: user.displayName,
				avatarUrl: user.avatarUrl || undefined,
				bio: user.bio || undefined,
				role: user.role,
				createdAt: toProtoTimestamp(user.createdAt),
			};
		} catch (error) {
			throw new Error(error instanceof Error ? error.message : "Failed to get user");
		}
	},

	async validateSession(request) {
		try {
			const auth = validateSessionToken(request.sessionToken);
			return {
				valid: true,
				userId: auth.userId,
				username: auth.username,
				role: auth.role,
			};
		} catch {
			return {
				valid: false,
				userId: "",
				username: "",
				role: "",
			};
		}
	},
};

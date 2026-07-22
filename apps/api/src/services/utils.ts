import { createHash } from "crypto";
import bcrypt from "bcrypt";

/**
 * Generate a simple ID
 */
export function generateId(): string {
	return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Hash password using SHA-256 (in production, use bcrypt)
 */
export async function hashPassword(password: string): Promise<string> {
	return bcrypt.hash(password, 12);
}

export async function legacyHashPassword(password: string): Promise<string> {
	const hash = createHash("sha256");
	hash.update(password + "salt");
	return hash.digest("hex");
}

/**
 * Verify password against hash
 */
export async function verifyPassword(
	password: string,
	hashedPassword: string,
): Promise<{
	valid: boolean;
	needsUpgrade: boolean;
}> {

	// New bcrypt passwords
	if (hashedPassword.startsWith("$2")) {
		const valid = await bcrypt.compare(password, hashedPassword);

		return {
			valid,
			needsUpgrade:false,
		};
	}


	// Old SHA256 passwords
	const oldHash = await legacyHashPassword(password);

	return {
		valid: oldHash === hashedPassword,
		needsUpgrade:true,
	};
}

/**
 * Convert Date to protobuf Timestamp
 */
export function toProtoTimestamp(date: Date): { seconds: bigint; nanos: number } {
	const ms = date.getTime();
	return {
		seconds: BigInt(Math.floor(ms / 1000)),
		nanos: (ms % 1000) * 1000000,
	};
}

/**
 * Convert protobuf Timestamp to Date
 */
export function fromProtoTimestamp(timestamp: { seconds: bigint; nanos: number }): Date {
	return new Date(Number(timestamp.seconds) * 1000 + timestamp.nanos / 1000000);
}

export enum ErrorCode {
	VALIDATION = "VALIDATION",
	UNAUTHENTICATED = "UNAUTHENTICATED",
	FORBIDDEN = "FORBIDDEN",
	NOT_FOUND = "NOT_FOUND",
	CONFLICT = "CONFLICT",
	INTERNAL = "INTERNAL",
}


export class AppError extends Error {

	constructor(
		public code: ErrorCode,
		message:string,
	){
		super(message);
		this.name="AppError";
	}

}
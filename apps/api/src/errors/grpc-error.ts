import { status } from "@grpc/grpc-js";
import { AppError, ErrorCode } from "./app-error";


export function errorToGrpcStatus(error:unknown){

	if(error instanceof AppError){

		switch(error.code){

			case ErrorCode.NOT_FOUND:
				return status.NOT_FOUND;

			case ErrorCode.UNAUTHENTICATED:
				return status.UNAUTHENTICATED;

			case ErrorCode.FORBIDDEN:
				return status.PERMISSION_DENIED;

			case ErrorCode.VALIDATION:
				return status.INVALID_ARGUMENT;

			case ErrorCode.CONFLICT:
				return status.ALREADY_EXISTS;

		}
	}

	return status.INTERNAL;
}
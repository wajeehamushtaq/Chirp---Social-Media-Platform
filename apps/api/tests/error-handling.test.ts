import { AppError, ErrorCode } from "../src/errors/app-error";
import { errorToGrpcStatus } from "../src/errors/grpc-error";
import { status } from "@grpc/grpc-js";

import { describe, it, expect } from "vitest";

it("maps not found errors",()=>{

    const error =
    new AppError(
     ErrorCode.NOT_FOUND,
     "missing"
    );
   
   
    expect(
     errorToGrpcStatus(error)
    )
    .toBe(status.NOT_FOUND);
   
   });
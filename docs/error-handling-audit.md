# Error Handling Audit

## Current problems

The API currently uses multiple strategies:

## Strategy 1: Return error inside response

Example:

auth.handler.ts

login():

{
 success:false,
 error:"Invalid email or password"
}

Used by:
- register
- login


## Strategy 2: Throw generic Error

Example:

posts.service.ts

throw new Error("Post not found")

Used by:
- posts
- users
- bookmarks


## Strategy 3: Catch and replace error

Example:

auth.handler.ts

throw new Error(error.message)

Problem:
- loses original error type
- impossible to map to grpc status


## Problems identified

1. No error classification
2. Client receives inconsistent errors
3. No grpc status mapping
4. Logs have no request correlation
5. Production debugging is difficult
import { describe, expect, it } from "vitest";
import { db, schema } from "../src/db";
import { eq } from "drizzle-orm";
import {
	legacyHashPassword,
} from "../src/services/utils";

import {
	loginUser,
} from "../src/services/auth.service";

import { generateId } from "../src/services/utils";


const {users}=schema;


describe("credential security",()=>{

it("allows old users to login and upgrades password", async()=>{

	const id=generateId();

	await db.insert(users).values({
		id,
		email:"old@test.com",
		username:"olduser",
		displayName:"Old User",
		passwordHash:
			await legacyHashPassword("password123"),
		role:"user",
	});


	await loginUser({
		email:"old@test.com",
		password:"password123",
	});


	const user=
	await db.select()
	.from(users)
	.where(
		eq(users.id,id)
	)
	.get();


	expect(
		user!.passwordHash.startsWith("$2")
	).toBe(true);

});


});
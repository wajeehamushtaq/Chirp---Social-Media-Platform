import { describe, it, expect, vi } from "vitest";
import { client } from "../src/db";
import { getHomeFeed } from "../src/services/feed.service";
import { createTestUser, createTestPost } from "./helpers";


describe("Query performance", () => {

	let queryCount = 0;

	const originalExecute = client.execute.bind(client);

	vi.spyOn(client, "execute")
		.mockImplementation(async (...args) => {
			queryCount++;
			return originalExecute(...args);
		});


	it("home feed should avoid N+1 queries", async () => {

		const user = await createTestUser();

		const author = await createTestUser();


		await createTestPost(
			author.id,
			"Hello"
		);


		queryCount = 0;


		await getHomeFeed(user.id,{
			limit:10
		});


		console.log(
			"SQL queries:",
			queryCount
		);


		expect(queryCount)
			.toBeLessThanOrEqual(6);

	});

});
import { and, eq, inArray, sql } from "drizzle-orm";
import { db, schema } from "../db";

const { likes, comments } = schema;


export async function getPostStats(
	postIds:string[],
	userId?:string
) {

	if(postIds.length === 0){
		return {};
	}


	const likeCounts = await db
		.select({
			postId: likes.postId,
			count: sql<number>`count(*)`
		})
		.from(likes)
		.where(inArray(likes.postId, postIds))
		.groupBy(likes.postId);



	const commentCounts = await db
		.select({
			postId: comments.postId,
			count: sql<number>`count(*)`
		})
		.from(comments)
		.where(inArray(comments.postId, postIds))
		.groupBy(comments.postId);



	let likedPosts = new Set<string>();

	if(userId){

		const liked = await db
			.select({
				postId:likes.postId
			})
			.from(likes)
			.where(
				and(
					inArray(likes.postId,postIds),
					eq(likes.userId,userId)
				)
			);


		likedPosts = new Set(
			liked.map(x=>x.postId!)
		);
	}



	const result:Record<string,any>={};


	for(const id of postIds){

		result[id]={
			likeCount:0,
			commentCount:0,
			isLiked:false
		};

	}


	for(const item of likeCounts){

		result[item.postId!].likeCount=item.count;

	}


	for(const item of commentCounts){

		result[item.postId].commentCount=item.count;

	}


	for(const id of likedPosts){

		result[id].isLiked=true;

	}


	return result;
}
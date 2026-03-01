import { define } from "../../../../../utils/core.ts";
import { createArchive, CreateArchiveData } from "../../../../../utils/exam.ts";

export type APICreateArchivePayload = Omit<CreateArchiveData, "questions">;

export const handler = define.handlers({
	async POST(ctx) {
		const { id, member } = ctx.state.classroom!;
		const { name }: APICreateArchivePayload = await ctx.req.json();

		const newArchive = await createArchive(id, member.userId, {
			name,
			questions: [],
		});
		return Response.json(newArchive);
	},
});

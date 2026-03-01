import { define } from "../../../../../utils/core.ts";
import { publishExam } from "../../../../../utils/exam.ts";

export interface APIPublishExamPayload {
	name: string;
	archiveId: string;
	duration: number | null;
}

export const handler = define.handlers({
	async POST(ctx) {
		const { id, member } = ctx.state.classroom!;
		const payload: APIPublishExamPayload = await ctx.req.json();

		const newExam = await publishExam({
			classroomId: id,
			authorId: member.userId,
			...payload,
		});
		return Response.json(newExam);
	},
});

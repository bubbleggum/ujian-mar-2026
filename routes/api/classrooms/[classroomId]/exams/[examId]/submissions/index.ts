import { define } from "../../../../../../../utils/core.ts";
import {
	createExamSubmission,
	CreateExamSubmissionData,
} from "../../../../../../../utils/exam.ts";

export const handler = define.handlers({
	async POST(ctx) {
		const { id, member } = ctx.state.classroom!;
		const { examId } = ctx.params;

		const payload: CreateExamSubmissionData = await ctx.req.json();
		const newSubmission = await createExamSubmission(
			id,
			examId,
			member.userId,
			payload,
		);

		return Response.json(newSubmission);
	},
});

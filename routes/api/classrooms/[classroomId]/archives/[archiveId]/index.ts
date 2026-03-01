import { define } from "../../../../../../utils/core.ts";
import {
	editArchive,
	ExamArchive,
	ExamQuestionData,
} from "../../../../../../utils/exam.ts";

export interface APIUpdateArchiveResult extends ExamArchive {
	questions: ExamQuestionData;
}

export const handler = define.handlers({
	async PUT(ctx) {
		const { archiveId } = ctx.params;
		const { id, member } = ctx.state.classroom!;

		const newQuestions: ExamQuestionData = await ctx.req.json();
		const updatedArchive = await editArchive(
			id,
			member.userId,
			archiveId,
			newQuestions,
		);

		return Response.json(updatedArchive satisfies APIUpdateArchiveResult);
	},
});

import { HttpError } from "fresh";
import { define } from "../../../../../../utils/core.ts";
import { fetchExam } from "../../../../../../utils/exam.ts";
import { STATUS_CODE } from "@std/http/status";

export const handler = define.middleware(async (ctx) => {
	const { id } = ctx.state.classroom!;
	const { examId } = ctx.params;

	const exam = await fetchExam(id, examId);

	if (!exam) {
		throw new HttpError(STATUS_CODE.NotFound, "Unknown Exam");
	} else {
		ctx.state.exam = exam;
		return await ctx.next();
	}
});

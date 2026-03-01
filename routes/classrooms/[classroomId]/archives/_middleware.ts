import { define } from "../../../../utils/core.ts";

export const handler = define.middleware(async (ctx) => {
	const { id, member } = ctx.state.classroom!;

	if (member.role === "student") {
		return ctx.redirect(`/classrooms/${id}/exams`);
	} else {
		return await ctx.next();
	}
});

import { createClassroom } from "../../../utils/classroom.ts";
import { define } from "../../../utils/core.ts";

export const handler = define.handlers({
	async POST(ctx) {
		const { user } = ctx.state;

		if (!user) {
			return ctx.redirect("/login");
		} else {
			const formData = await ctx.req.formData();

			const classroomName = formData.get("classroom_name");

			if (typeof classroomName !== "string") {
				return ctx.redirect("/new");
			} else {
				const newClassroom = await createClassroom({
					name: classroomName,
					homeroomId: user.id,
				});
				return ctx.redirect(`/classrooms/${newClassroom.id}/exams`);
			}
		}
	},
});

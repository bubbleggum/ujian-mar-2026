import { HttpError } from "fresh";
import { define } from "../../utils/core.ts";
import { STATUS_CODE } from "@std/http/status";
import {
	createMember,
	fetchBan,
	fetchInviteCode,
	fetchMember,
} from "../../utils/classroom.ts";

export const handler = define.handlers({
	async POST(ctx) {
		const { user } = ctx.state;

		if (!user) {
			throw new HttpError(STATUS_CODE.Unauthorized);
		} else {
			const formData = await ctx.req.formData();

			const code = formData.get("code");

			if (typeof code !== "string") {
				throw new HttpError(STATUS_CODE.BadRequest);
			} else {
				const classroomId = await fetchInviteCode(code);

				if (!classroomId) {
					return ctx.redirect("/new");
				} else {
					const existedMember = await fetchMember(
						classroomId,
						user.id,
					);

					if (!existedMember) {
						const ban = await fetchBan(classroomId, user.id);

						if (ban) {
							return ctx.redirect("/new");
						} else {
							await createMember(classroomId, user.id, {
								nickname: null,
								role: "student",
								userId: user.id,
							});
						}
					}

					return ctx.redirect(`/classrooms/${classroomId}/exams`);
				}
			}
		}
	},
});

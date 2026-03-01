import { HttpError } from "fresh";
import {
	fetchJoinedClassrooms,
	fetchMember,
} from "../../../../utils/classroom.ts";
import { define } from "../../../../utils/core.ts";
import { STATUS_CODE } from "@std/http/status";

export const handler = define.middleware(async (ctx) => {
	const { user } = ctx.state;
	const { classroomId } = ctx.params;

	if (!user) {
		throw new HttpError(STATUS_CODE.Unauthorized);
	} else {
		const joinedClassrooms = await fetchJoinedClassrooms(user.id);
		const classroom = joinedClassrooms.find((classroom) =>
			classroom.id === classroomId
		);

		if (!classroom) {
			throw new HttpError(STATUS_CODE.NotFound, "Unknown Classroom");
		} else {
			const member = await fetchMember(classroom.id, user.id);

			if (!member) {
				throw new Error(
					`User ${user.id} joined classroom ${classroom.id} but has no member data`,
				);
			} else {
				ctx.state.classroom = { ...classroom, member };
				return await ctx.next();
			}
		}
	}
});

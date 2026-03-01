import { HttpError } from "fresh";
import { define } from "../../../../../utils/core.ts";
import { STATUS_CODE } from "@std/http/status";
import {
	editMember,
	EditMemberData,
	removeMember,
} from "../../../../../utils/classroom.ts";

export const handler = define.handlers({
	async PATCH(ctx) {
		const { memberId } = ctx.params;
		const classroom = ctx.state.classroom!;

		if (classroom.member.role !== "homeroom") {
			throw new HttpError(STATUS_CODE.Forbidden);
		} else {
			const { nickname, role }: EditMemberData = await ctx.req.json();

			if (memberId === classroom.member.userId) {
				const updatedMember = await editMember(classroom.id, memberId, {
					nickname,
				});
				return Response.json(updatedMember);
			} else {
				const updatedMember = await editMember(classroom.id, memberId, {
					nickname,
					role,
				});
				return Response.json(updatedMember);
			}
		}
	},
	async DELETE(ctx) {
		const { memberId } = ctx.params;
		const classroom = ctx.state.classroom!;

		if (classroom.member.role !== "homeroom") {
			throw new HttpError(STATUS_CODE.Forbidden);
		} else if (memberId === classroom.member.userId) {
			throw new HttpError(STATUS_CODE.BadRequest);
		} else {
			await removeMember(classroom.id, memberId);
			return new Response(null, { status: STATUS_CODE.NoContent });
		}
	},
});

import { HttpError } from "fresh";
import {
	createBan,
	fetchBan,
	MemberBan,
	removeBan,
} from "../../../../../utils/classroom.ts";
import { define } from "../../../../../utils/core.ts";
import { STATUS_CODE } from "@std/http/status";

export type APICreateBanData = Pick<MemberBan, "reason">;

export const handler = define.handlers({
	async DELETE(ctx) {
		const { classroomId, memberId } = ctx.params;

		const ban = await fetchBan(classroomId, memberId);

		if (!ban) {
			throw new HttpError(STATUS_CODE.NotFound, "Unknown Ban");
		} else {
			await removeBan(classroomId, memberId);
			return new Response(null, { status: STATUS_CODE.NoContent });
		}
	},
	async GET(ctx) {
		const { classroomId, memberId } = ctx.params;

		const ban = await fetchBan(classroomId, memberId);

		if (!ban) {
			throw new HttpError(STATUS_CODE.NotFound, "Unknown Ban");
		} else {
			return Response.json(ban);
		}
	},
	async POST(ctx) {
		const { classroomId, memberId } = ctx.params;
		const { member } = ctx.state.classroom!;

		const ban = await fetchBan(classroomId, memberId);

		if (ban) {
			throw new HttpError(
				STATUS_CODE.BadRequest,
				"This user is already banned",
			);
		} else {
			if (member.userId === memberId) {
				throw new HttpError(
					STATUS_CODE.BadRequest,
					"You can't ban yourself",
				);
			} else {
				const { reason }: APICreateBanData = await ctx.req.json();
				const newBan = await createBan({
					classroomId,
					memberId,
					reason,
				});

				return Response.json(newBan);
			}
		}
	},
});

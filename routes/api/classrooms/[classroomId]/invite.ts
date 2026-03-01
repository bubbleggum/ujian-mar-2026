import { HttpError } from "fresh";
import { define } from "../../../../utils/core.ts";
import { STATUS_CODE } from "@std/http/status";
import {
	createInvite,
	fetchInviteClassroom,
} from "../../../../utils/classroom.ts";

export interface APICreateInviteResult {
	inviteCode: string;
}

export interface APIFetchInviteResult {
	inviteCode: string | null;
}

export const handler = define.handlers({
	async GET(ctx) {
		const classroom = ctx.state.classroom!;

		if (classroom.member.role !== "homeroom") {
			throw new HttpError(STATUS_CODE.Forbidden);
		} else {
			const inviteCode = await fetchInviteClassroom(classroom.id);
			return Response.json({ inviteCode } satisfies APIFetchInviteResult);
		}
	},
	async PUT(ctx) {
		const classroom = ctx.state.classroom!;

		if (classroom.member.role !== "homeroom") {
			throw new HttpError(STATUS_CODE.Forbidden);
		} else {
			const inviteCode = await createInvite(classroom.id);
			return Response.json(
				{ inviteCode } satisfies APICreateInviteResult,
			);
		}
	},
});

import { HttpError } from "fresh";
import { define } from "../../../../../utils/core.ts";
import { STATUS_CODE } from "@std/http/status";

export const handler = define.middleware(async (ctx) => {
	const { member } = ctx.state.classroom!;

	if (member.role === "homeroom") {
		return await ctx.next();
	} else {
		throw new HttpError(STATUS_CODE.Forbidden);
	}
});

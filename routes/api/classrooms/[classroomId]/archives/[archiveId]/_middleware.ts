import { HttpError } from "fresh";
import { define } from "../../../../../../utils/core.ts";
import { fetchArchive } from "../../../../../../utils/exam.ts";
import { STATUS_CODE } from "@std/http/status";

export const handler = define.middleware(async (ctx) => {
	const { archiveId } = ctx.params;
	const { id, member } = ctx.state.classroom!;

	const archive = await fetchArchive(id, member.userId, archiveId);

	if (!archive) {
		throw new HttpError(STATUS_CODE.NotFound);
	} else {
		return await ctx.next();
	}
});

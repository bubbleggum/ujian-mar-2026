import { page, RouteConfig } from "fresh";
import { define } from "../../../../../utils/core.ts";
import {
	fetchArchive,
	fetchArchiveQuestions,
} from "../../../../../utils/exam.ts";
import { ArchiveEdit } from "./(_islands)/ArchiveEdit.tsx";

export const config: RouteConfig = {
	skipInheritedLayouts: true,
};

export const handler = define.handlers({
	async GET(ctx) {
		const { archiveId } = ctx.params;
		const { id, member } = ctx.state.classroom!;

		const archive = await fetchArchive(id, member.userId, archiveId);

		if (!archive) {
			return ctx.redirect(`/classrooms/${id}/archives`);
		} else {
			const questions = await fetchArchiveQuestions(id, archiveId) ?? [];
			return page({ archive, questions });
		}
	},
});

export default define.page<typeof handler>((ctx) => {
	const { archive, questions } = ctx.data;

	return <ArchiveEdit archive={archive} initialQuestions={questions} />;
});

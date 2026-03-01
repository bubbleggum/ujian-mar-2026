import { page } from "fresh";
import { define } from "../../../../utils/core.ts";
import { fetchArchives } from "../../../../utils/exam.ts";
import { NewArchive } from "./(_islands)/NewArchive.tsx";
import { ArchiveItem } from "./(_components)/ArchiveItem.tsx";

export const handler = define.handlers({
	async GET(ctx) {
		const { id, member } = ctx.state.classroom!;

		const archives = await fetchArchives(id, member.userId);
		return page({ archives });
	},
});

export default define.page<typeof handler>((ctx) => {
	const { data: { archives } } = ctx;

	return (
		<div class="flex flex-col gap-3 pt-3 size-full">
			<div class="flex px-3">
				<NewArchive classroomId={ctx.state.classroom!.id} />
			</div>
			<div class="flex h-full gap-3 px-3 pb-3 overflow-x-scroll">
				{archives.map((archive) => (
					<ArchiveItem key={archive.id} archive={archive} />
				))}
			</div>
		</div>
	);
});

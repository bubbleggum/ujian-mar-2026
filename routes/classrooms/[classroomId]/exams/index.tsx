import { page } from "fresh";
import { define } from "../../../../utils/core.ts";
import { fetchExams, fetchSubmittedExams } from "../../../../utils/exam.ts";
import { ExamItem } from "./(_islands)/ExamItem.tsx";

export const handler = define.handlers({
	async GET(ctx) {
		const { id, member } = ctx.state.classroom!;
		const exams = await fetchExams(id);

		return page({
			currentUserId: member.userId,
			mode: member.role,
			exams,
			finished: await fetchSubmittedExams(member.userId),
		});
	},
});

export default define.page<typeof handler>((ctx) => {
	const { data: { currentUserId, mode, exams, finished } } = ctx;

	return (
		<div class="flex flex-col gap-3 md:pt-3 size-full">
			<div class="flex flex-col md:flex-row size-full gap-3 px-3 pb-3 pt-3 md:pt-0 overflow-x-scroll">
				{exams.map((exam) => (
					<ExamItem
						key={exam.id}
						exam={exam}
						author={exam.authorId === currentUserId}
						mode={mode}
						finished={!!finished.find((submission) =>
							submission.id === exam.id
						)}
					/>
				))}
			</div>
		</div>
	);
});

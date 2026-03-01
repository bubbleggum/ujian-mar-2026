import { page, RouteConfig } from "fresh";
import { define } from "../../../../../utils/core.ts";
import {
	createShuffledQuestions,
	fetchExam,
	fetchExamSubmission,
} from "../../../../../utils/exam.ts";
import { ExamView } from "./(_islands)/ExamView.tsx";

export const config: RouteConfig = {
	skipInheritedLayouts: true,
};

export const handler = define.handlers({
	async GET(ctx) {
		const { id, member } = ctx.state.classroom!;
		const { examId } = ctx.params;

		const exam = await fetchExam(id, examId);

		if (!exam) {
			return ctx.redirect(`/classrooms/${id}/exams`);
		} else {
			const submission = await fetchExamSubmission(
				id,
				exam.id,
				member.userId,
			);

			if (submission) {
				return page({
					classroomId: exam.classroomId,
					exam,
					questions: null,
					alreadySubmit: true,
				});
			} else {
				const questions = await createShuffledQuestions(
					id,
					exam.id,
					member.userId,
				);
				return page({
					classroomId: exam.classroomId,
					exam,
					questions,
					alreadySubmit: false,
				});
			}
		}
	},
});

export default define.page<typeof handler>((ctx) => {
	const { data } = ctx;

	if (data.alreadySubmit) {
		return (
			<div class="flex flex-col justify-center items-center h-dvh p-5 gap-2 bg-linear-to-br from-[#0B0A0B] to-[#160416] font-[Outfit] select-none">
				<p class="font-bold text-white">You've already submit!</p>
				<a
					href={`/classrooms/${data.exam.classroomId}/exams`}
					class="flex items-center pl-2 pr-3 py-1 gap-2 bg-[#09080A] text-[#B8B8B8] border border-[#323232] hover:border-[#B8B8B8] rounded-xl transition-all ease-in-out duration-200"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="lucide lucide-chevron-left-icon lucide-chevron-left"
					>
						<path d="m15 18-6-6 6-6" />
					</svg>
					<p class="font-medium text-sm">Back To Classroom</p>
				</a>
			</div>
		);
	} else {
		return <ExamView exam={data.exam} questions={data.questions!} />;
	}
});

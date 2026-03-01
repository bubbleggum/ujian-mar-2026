import { page, RouteConfig } from "fresh";
import { define } from "../../../../../../utils/core.ts";
import {
	fetchExam,
	fetchExamQuestions,
	fetchExamSubmissions,
} from "../../../../../../utils/exam.ts";
import { SubmissionsView } from "./(_islands)/SubmissionsView.tsx";

export const config: RouteConfig = {
	skipInheritedLayouts: true,
};

export const handler = define.handlers({
	async GET(ctx) {
		const { id, member } = ctx.state.classroom!;
		const { examId } = ctx.params;

		const exam = await fetchExam(id, examId);

		if (
			!exam ||
			(member.role !== "homeroom" && member.userId !== exam.authorId)
		) {
			return ctx.redirect(`/classrooms/${id}/exams`);
		} else {
			const questions = await fetchExamQuestions(id, examId);

			if (!questions) {
				throw new Error("Can't find exam questions data");
			} else {
				const submissions = await fetchExamSubmissions(id, examId);
				return page({ exam, questions, submissions });
			}
		}
	},
});

export default define.page<typeof handler>((ctx) => {
	const { exam, questions, submissions } = ctx.data;

	return (
		<div class="flex flex-col h-dvh gap-5 px-3 bg-linear-to-br from-[#0B0A0B] to-[#160416] font-[Outfit] select-none relative">
			<div class="flex flex-col gap-5 overflow-y-auto no-scrollbar">
				<SubmissionsView
					questions={questions}
					submissions={submissions}
				/>
				<div class="flex justify-between items-center w-full pt-5 gap-2 sticky top-0 order-first relative">
					<a
						href={`/classrooms/${exam.classroomId}/exams`}
						class="flex items-center pl-4 pr-6 py-2 gap-2 bg-[#09080A] text-[#B8B8B8] border border-[#323232] hover:border-[#B8B8B8] rounded-xl transition-all ease-in-out duration-200"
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
						<p class="font-medium text-sm">{exam.name}</p>
					</a>
					<a
						href={`/api/classrooms/${exam.classroomId}/exams/${exam.id}/submissions/download`}
						download
						class="flex items-center px-4 py-1.5 md:gap-2 bg-[#09080A] text-[#B8B8B8] border border-[#323232] hover:border-[#B8B8B8] rounded-xl relative transition-all ease-in-out duration-200"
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
							class="lucide lucide-download-icon lucide-download"
						>
							<path d="M12 15V3" />
							<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
							<path d="m7 10 5 5 5-5" />
						</svg>
						<p class="hidden md:flex font-medium text-sm">
							Export as CSV
						</p>
					</a>
				</div>
			</div>
		</div>
	);
});

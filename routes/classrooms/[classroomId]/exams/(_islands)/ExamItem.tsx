import { Exam } from "../../../../../utils/exam.ts";
import { timeRemaining } from "@egamagz/time-ago";
import { User } from "../../../../../utils/user.ts";
import { MemberRole } from "../../../../../utils/classroom.ts";

interface Props {
	exam: Exam & { author: User | null };
	author: boolean;
	mode: MemberRole;
	finished: boolean;
}

export function ExamItem({ exam, mode, author, finished }: Props) {
	const ongoing = !exam.endedAt || Date.parse(exam.endedAt) > Date.now();

	return (
		<div class="flex flex-col p-5 md:p-3 w-full md:min-w-56 md:w-auto h-auto md:h-full bg-linear-to-b from-[#0B0A0B] to-[#161204] font-[Outfit] border border-[#1B1B1B] hover:border-[#CDA948] rounded-3xl transition-all ease-in-out duration-200">
			{(exam.endedAt && ongoing) && (
				<div class="flex items-center px-3 py-2 gap-2 bg-linear-to-r from-[#0D0B03] to-[#2A2105] border border-[#877134] rounded-2xl">
					<div class="size-4 bg-[#CDA948] rounded-full"></div>
					<p class="text-[#CDA948] text-xs font-semibold">
						Ended {timeRemaining(new Date(exam.endedAt))}
					</p>
				</div>
			)}
			<div class="flex flex-col grow gap-2 justify-end">
				<div class="flex flex-col font-semibold">
					<p class="text-white text-2xl">{exam.name}</p>
					<p class="text-[#CEAD53] text-xs text-wrap">
						by @{exam.author?.username ?? "unknown"}
					</p>
				</div>
				<div class="flex items-center gap-1">
					<p class="font-bold text-[#F4D786] text-xs">
						{exam.questionsAmount} Question(s)
					</p>
				</div>
				{mode === "student" && (
					<button
						class="flex items-center justify-center w-full py-2 gap-2 bg-linear-to-b from-[#CDA948] to-[#CDA948] hover:from-[#0D0B03] hover:to-[#2A2105] text-[#1F1906] hover:text-[#CDA948] border border-[#877134] hover:border-[#FFE867] rounded-xl disabled:opacity-50 transition-all ease-in-out duration-200"
						type="button"
						disabled={!!exam.endedAt && !ongoing || finished}
						onClick={() =>
							globalThis.location.href =
								`/classrooms/${exam.classroomId}/exams/${exam.id}`}
					>
						<p class="font-semibold text-sm">
							{!finished ? "Take Exam" : "Turned In"}
						</p>
					</button>
				)}
				{(mode === "homeroom" || author) && (
					<button
						class="flex items-center justify-center w-full py-2 gap-2 bg-linear-to-b from-[#CDA948] to-[#CDA948] hover:from-[#0D0B03] hover:to-[#2A2105] text-[#1F1906] hover:text-[#CDA948] border border-[#877134] hover:border-[#FFE867] rounded-xl disabled:opacity-50 transition-all ease-in-out duration-200"
						type="button"
						onClick={() =>
							globalThis.location.href =
								`/classrooms/${exam.classroomId}/exams/${exam.id}/submissions`}
					>
						<p class="font-semibold text-sm">See Results</p>
					</button>
				)}
			</div>
		</div>
	);
}

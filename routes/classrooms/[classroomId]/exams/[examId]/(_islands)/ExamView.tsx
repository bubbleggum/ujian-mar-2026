import { Dispatch, StateUpdater, useEffect, useState } from "preact/hooks";
import { Exam, ExamQuestionData } from "../../../../../../utils/exam.ts";
import { format } from "@std/fmt/duration";

interface Props {
	exam: Exam;
	questions: ExamQuestionData;
}

export function ExamView({ exam, questions }: Props) {
	const [currentQuestionId, setCurrentQuestionId] = useState(0);
	const [choices, setChoices] = useState<(number | null)[]>(
		questions.map(() => null),
	);
	const [finishing, setFinishing] = useState(false);
	const [finished, setFinished] = useState(false);
	const [showConfirm, setShowConfirm] = useState(false);

	const [timer, setTimer] = useState(
		exam.endedAt
			? Math.floor(Date.parse(exam.endedAt) / 1_000) -
				Math.floor(Date.now() / 1_000)
			: null,
	);
	const currentQuestion = questions.at(currentQuestionId);

	async function finishExam() {
		setFinishing(true);

		const response = await fetch(
			`/api/classrooms/${exam.classroomId}/exams/${exam.id}/submissions`,
			{
				method: "POST",
				body: JSON.stringify(choices),
			},
		);

		if (response.ok) {
			setFinished(true);
		}

		setFinishing(false);
	}

	useEffect(() => {
		const interval = setInterval(() => {
			if (exam.endedAt && timer && timer > 0) {
				setTimer(
					Math.floor(Date.parse(exam.endedAt) / 1_000) -
						Math.floor(Date.now() / 1_000),
				);
			}
		}, 1_000);
		return () => clearInterval(interval);
	});

	if (!finished) {
		return (
			<div class="flex flex-col h-dvh px-6 bg-linear-to-br from-[#0B0A0B] to-[#160416] font-[Outfit] select-none">
				<div class="flex flex-col gap-10 overflow-y-auto relative no-scrollbar">
					{currentQuestion && (
						<div class="flex flex-col justify-center gap-4 w-full text-center">
							<div class="flex flex-col items-center">
								<p class="text-[#B8B8B8] text-sm font-semibold">
									Question {currentQuestionId + 1}
								</p>
								<p class="text-white text-2xl font-bold">
									{currentQuestion.question}
								</p>
							</div>
							<div class="flex flex-col gap-2 w-full font-semibold">
								{currentQuestion.choices.map((
									choice,
									choiceId,
								) => (
									<Choice
										key={choiceId}
										choice={choice}
										choiceId={choiceId}
										setChoices={setChoices}
										selected={choices.at(
											currentQuestionId,
										) ===
											choiceId}
										questionId={currentQuestionId}
									/>
								))}
							</div>
						</div>
					)}
					<div class="flex md:justify-center items-center w-full pt-5 gap-2 font-[Outfit] font-medium text-sm sticky top-0 order-first">
						<button
							class="flex justify-center items-center size-10 bg-[#09080A] border border-[#4B4E61] rounded-full"
							type="button"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#B8B8B8"
								stroke-width="1.75"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="lucide lucide-x-icon lucide-x"
							>
								<path d="M18 6 6 18" />
								<path d="m6 6 12 12" />
							</svg>
						</button>
						{timer && (
							<div class="flex gap-2 items-center h-10 px-3 bg-linear-to-br from-[#09080A] to-[#330707] text-[#FF3D3D] border border-[#FF2A2A] rounded-full">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="20"
									height="20"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.75"
									stroke-linecap="round"
									stroke-linejoin="round"
									class="lucide lucide-alarm-clock-icon lucide-alarm-clock"
								>
									<circle cx="12" cy="13" r="8" />
									<path d="M12 9v4l2 2" />
									<path d="M5 3 2 6" />
									<path d="m22 6-3-3" />
									<path d="M6.38 18.7 4 21" />
									<path d="M17.64 18.67 20 21" />
								</svg>
								<p>
									{format(timer * 1_000, {
										ignoreZero: true,
									})}
								</p>
							</div>
						)}
						<button
							class="flex gap-2 items-center h-10 px-5 bg-[#CDA948] text-[#1F1906] rounded-full disabled:opacity-50 transition-all ease-in-out duration-300"
							type="button"
							disabled={choices.includes(null) || finishing}
							onClick={() => setShowConfirm(true)}
						>
							<p>Finish</p>
						</button>
					</div>
					<div class="flex justify-center w-full pb-5 gap-2 font-[Poppins] font-semibold text-sm sticky bottom-0">
						<button
							class="flex items-center gap-2 p-2 pr-3 bg-[#0B0A0B] text-white border border-[#1E1E1E] hover:border-[#9D9D9D] rounded-2xl disabled:text-[#9D9D9D] transition-all ease-in-out duration-300"
							type="button"
							disabled={currentQuestionId < 1}
							onClick={() =>
								setCurrentQuestionId((currentId) =>
									currentId - 1
								)}
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="lucide lucide-chevron-left-icon lucide-chevron-left"
							>
								<path d="m15 18-6-6 6-6" />
							</svg>
							<p>
								Back
							</p>
						</button>
						<button
							class="flex items-center gap-2 p-2 pl-3 bg-[#0B0A0B] text-white border border-[#1E1E1E] hover:border-[#9D9D9D] rounded-2xl disabled:text-[#9D9D9D] transition-all ease-in-out duration-300"
							type="button"
							disabled={currentQuestionId >=
								(questions.length - 1)}
							onClick={() =>
								setCurrentQuestionId((currentId) =>
									currentId + 1
								)}
						>
							<p>
								Next
							</p>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="lucide lucide-chevron-right-icon lucide-chevron-right"
							>
								<path d="m9 18 6-6-6-6" />
							</svg>
						</button>
					</div>
				</div>
				{showConfirm && (
					<div class="flex flex-col justify-center items-center p-6 gap-5 backdrop-blur-xl fixed inset-0 bg-black/75">
						<div class="flex justify-center items-center size-20 bg-[#1F0606] text-[#FF2A2A] rounded-full">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="40"
								height="40"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2.5"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="lucide lucide-triangle-alert-icon lucide-triangle-alert"
							>
								<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
								<path d="M12 9v4" />
								<path d="M12 17h.01" />
							</svg>
						</div>
						<div class="flex flex-col gap-2 items-center">
							<p class="font-bold text-white text-lg">
								Are you sure?
							</p>
							<p class="font-medium text-[#B8B8B8] text-center">
								You can't edit your answers
								after<br />submitting this exam
							</p>
						</div>
						<div class="flex flex-col md:flex-row gap-3 w-full max-w-60 font-semibold text-white">
							<button
								class="flex justify-center items-center py-2 grow bg-[#FF1D1D] rounded-xl disabled:opacity-50"
								type="button"
								disabled={choices.includes(null) || finishing}
								onClick={() => finishExam()}
							>
								Yes, I'm sure
							</button>
							<button
								class="flex justify-center items-center py-2 grow bg-[#323232] rounded-xl disabled:opacity-50"
								type="button"
								disabled={finishing}
								onClick={() => setShowConfirm(false)}
							>
								No, Cancel
							</button>
						</div>
					</div>
				)}
			</div>
		);
	} else {
		return (
			<div class="flex flex-col justify-center items-center h-dvh gap-5 bg-linear-to-br from-[#0B0A0B] to-[#160416] font-[Outfit] select-none">
				<div class="flex justify-center items-center size-20 bg-[#1F1906] text-[#FFE867] rounded-full">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="40"
						height="40"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="3"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="lucide lucide-check-icon lucide-check"
					>
						<path d="M20 6 9 17l-5-5" />
					</svg>
				</div>
				<div class="flex flex-col items-center">
					<p class="font-bold text-white text-xl">
						You finished the exam!
					</p>
					<p class="font-medium text-[#B8B8B8] text-lg">
						You can go back to classrooms now
					</p>
				</div>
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
					<p class="font-medium text-sm">Back to Classroom</p>
				</a>
			</div>
		);
	}
}

function Choice({
	choice,
	choiceId,
	questionId,
	setChoices,
	selected,
}: {
	choice: string;
	choiceId: number;
	questionId: number;
	setChoices: Dispatch<StateUpdater<(number | null)[]>>;
	selected: boolean;
}) {
	return (
		<button
			class="flex flex-col justify-center p-2 bg-linear-to-b from-[#09080A] data-[selected=true]:from-[#0B0A0B] to-[#09080A] data-[selected=true]:to-[#1F1906] text-white data-[selected=true]:text-[#F0C243] border border-[#323232] data-[selected=true]:border-[#CDA948] rounded-xl"
			type="button"
			data-selected={selected}
			onClick={() =>
				setChoices((oldChoices) =>
					oldChoices.with(questionId, choiceId)
				)}
		>
			<p>{choice}</p>
		</button>
	);
}

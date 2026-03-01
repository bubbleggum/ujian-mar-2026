import { Dispatch, StateUpdater, useState } from "preact/hooks";
import {
	ExamQuestionData,
	ExamSubmissionWithUser,
} from "../../../../../../../utils/exam.ts";
import { timeAgo } from "@egamagz/time-ago";

interface Props {
	questions: ExamQuestionData;
	submissions: ExamSubmissionWithUser[];
}

export function SubmissionsView({ questions, submissions }: Props) {
	const [focusId, setFocusId] = useState<string | null>(null);

	return (
		<div class="flex flex-col gap-2 px-2 pb-5">
			{submissions.map((submission) => (
				<Submission
					key={submission.userId}
					focus={focusId === submission.userId}
					questions={questions}
					submission={submission}
					setFocusId={setFocusId}
				/>
			))}
		</div>
	);
}

function Submission(
	{ focus, questions, submission, setFocusId }: {
		focus: boolean;
		questions: ExamQuestionData;
		submission: ExamSubmissionWithUser;
		setFocusId: Dispatch<StateUpdater<string | null>>;
	},
) {
	return (
		<button
			class="flex group flex-col p-5 bg-linear-to-b data-[focus=true]:bg-linear-to-r from-[#0B0A0B] to-[#160416] font-[Outfit] border border-[#323232] rounded-2xl transition-all ease-in-out duration-200"
			type="button"
			data-focus={focus}
			onClick={() =>
				setFocusId((original) =>
					original === submission.userId ? null : submission.userId
				)}
		>
			<div class="flex justify-between w-full">
				<div class="flex items-center gap-3">
					<img
						class="size-8 rounded-full"
						src={submission.user?.avatar_url ?? "/avatar.png"}
					/>
					<div class="flex flex-col items-start">
						<p class="font-bold text-white text-sm">
							{submission.user?.username ?? "unknown"}
						</p>
						<p class="font-bold text-[#B8B8B8] text-xs">
							Finished {timeAgo(new Date(submission.submittedAt))}
						</p>
					</div>
				</div>
				<div class="flex items-center gap-2 text-white">
					<p class="text-sm font-bold opacity-0 group-data-[focus=true]:opacity-100 transition-all ease-in-out duration-200">
						{Math.round(submission.points)} pts
					</p>
				</div>
			</div>
			<div class="flex flex-col group-data-[focus=true]:mt-3 gap-2 h-0 group-data-[focus=true]:h-auto text-left opacity-0 group-data-[focus=true]:opacity-100 overflow-hidden transition-all ease-in-out duration-200">
				<div class="flex flex-col items-start gap-2">
					<p class="text-white font-bold">
						Out of {questions.length} questions
					</p>
					<div class="flex flex-col gap-1 font-medium text-[#B8B8B8] text-xs">
						<div class="flex items-center gap-1">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#FFE867"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="lucide lucide-check-icon lucide-check"
							>
								<path d="M20 6 9 17l-5-5" />
							</svg>
							<p>
								{submission.choices.filter((choice) =>
									choice === 0
								).length} correct
							</p>
						</div>
						<div class="flex items-center gap-1">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#FF4343"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="lucide lucide-x-icon lucide-x"
							>
								<path d="M18 6 6 18" />
								<path d="m6 6 12 12" />
							</svg>
							<p>
								{submission.choices.filter((choice) =>
									choice !== 0 && choice !== null
								).length} incorrect
							</p>
						</div>
						<div class="flex items-center gap-1">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#E5E5E5"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="lucide lucide-square-slash-icon lucide-square-slash"
							>
								<rect
									width="18"
									height="18"
									x="3"
									y="3"
									rx="2"
								/>
								<line x1="9" x2="15" y1="15" y2="9" />
							</svg>
							<p>
								{submission.choices.filter((choice) =>
									choice === null
								).length} unanswered
							</p>
						</div>
					</div>
					<div class="w-full grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
						{questions.map((question, id) => {
							const selected = submission.choices.at(id);

							return (
								<div
									key={id}
									class="flex flex-col px-4 py-3 gap-2 bg-black/50 font-[Outfit] rounded-xl"
								>
									<div class="flex flex-col items-start text-[#D9D9D9]">
										<p class="font-bold text-xs">
											Question {id + 1}
										</p>
										<p class="font-extrabold text-lg">
											{question.question}
										</p>
									</div>
									<div class="flex flex-col gap-1">
										{question.choices.map((
											choice,
											choiceId,
										) => {
											const selection = selected ===
													choiceId
												? choiceId === 0
													? "correct"
													: "incorrect"
												: choiceId === 0
												? "missed"
												: "unselected";

											return (
												<div
													key={choiceId}
													class="flex group items-center px-3 py-2 gap-3 data-[selection=incorrect]:bg-[#FF2A2A] data-[selection=correct]:bg-[#F0C243] data-[selection=missed]:bg-[#1F1906] text-[#B8B8B8] data-[selection=incorrect]:text-white data-[selection=correct]:text-[#1F1906] border border-transparent data-[selection=missed]:border-[#F0C243] rounded-xl"
													data-selection={selection}
												>
													<div class="flex shrink-0 justify-center items-center group-data-[selection=incorrect]:bg-white group-data-[selection=correct]:bg-[#1F1906] size-5 border border-[#D9D9D9] group-data-[selection=incorrect]:border-white group-data-[selection=correct]:border-[#1F1906] group-data-[selection=missed]:border-[#F0C243] rounded-full">
														{selection ===
																"correct" && (
															<svg
																xmlns="http://www.w3.org/2000/svg"
																width="12"
																height="12"
																viewBox="0 0 24 24"
																fill="none"
																stroke="#F0C243"
																stroke-width="4"
																stroke-linecap="round"
																stroke-linejoin="round"
																class="lucide lucide-check-icon lucide-check"
															>
																<path d="M20 6 9 17l-5-5" />
															</svg>
														)}
														{selection ===
																"incorrect" && (
															<svg
																xmlns="http://www.w3.org/2000/svg"
																width="12"
																height="12"
																viewBox="0 0 24 24"
																fill="none"
																stroke="#FF2A2A"
																stroke-width="4"
																stroke-linecap="round"
																stroke-linejoin="round"
																class="lucide lucide-x-icon lucide-x"
															>
																<path d="M18 6 6 18" />
																<path d="m6 6 12 12" />
															</svg>
														)}
													</div>
													<p class="font-semibold group-data-[selection=missed]:text-[#F0C243] text-sm">
														{choice}
													</p>
												</div>
											);
										})}
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</button>
	);
}

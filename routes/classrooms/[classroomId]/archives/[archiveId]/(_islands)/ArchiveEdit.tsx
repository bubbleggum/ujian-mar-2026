import { useState } from "preact/hooks";
import { ExamArchive, ExamQuestionData } from "../../../../../../utils/exam.ts";
import { APIUpdateArchiveResult } from "../../../../../api/classrooms/[classroomId]/archives/[archiveId]/index.ts";

interface Props {
	archive: ExamArchive;
	initialQuestions: ExamQuestionData;
}

export function ArchiveEdit({ archive, initialQuestions }: Props) {
	const [saving, setSaving] = useState(false);
	const [questions, setQuestions] = useState(initialQuestions);
	const [currentQuestionId, setCurrentQuestionId] = useState(0);

	const currentQuestion = questions.at(currentQuestionId);

	async function saveQuestions() {
		setSaving(true);

		const response = await fetch(
			`/api/classrooms/${archive.classroomId}/archives/${archive.id}`,
			{
				method: "PUT",
				body: JSON.stringify(questions),
			},
		);

		if (response.ok) {
			const updatedArchive: APIUpdateArchiveResult = await response
				.json();
			setQuestions(updatedArchive.questions);
		}

		setSaving(false);
	}

	return (
		<div class="flex flex-col h-dvh gap-5 bg-linear-to-br from-[#0B0A0B] to-[#160416] select-none relative">
			{currentQuestion && (
				<div class="flex flex-col grow gap-3 px-5 py-24 overflow-y-auto no-scrollbar">
					<div class="flex flex-col gap-2 font-[Outfit]">
						<p class="font-semibold text-[#9D9D9D]">
							Question {currentQuestionId + 1}
						</p>
						<textarea
							class="bg-black/30 focus:bg-black/50 px-3 py-2 font-bold text-white text-lg rounded-2xl outline-none no-scrollbar"
							value={currentQuestion.question}
							onInput={(input) =>
								setQuestions((oldQuestions) =>
									oldQuestions.with(currentQuestionId, {
										...currentQuestion,
										question: input.currentTarget.value,
									})
								)}
						>
						</textarea>
					</div>
					<div class="flex flex-col font-[Outfit]">
						<p class="font-semibold text-[#9D9D9D]">
							Choices
						</p>
						<p class="font-medium text-white text-sm">
							Set the correct and wrong answers for this questions
						</p>
					</div>
					<div class="flex flex-col gap-2 font-[Outfit] font-semibold">
						{currentQuestion.choices.map((choice, choiceId) => (
							<div
								key={choiceId}
								class="flex group items-center relative"
								data-removable={choiceId !== 0}
							>
								<input
									class="peer grow px-4 group-data-[removable=true]:pr-12 h-10 bg-gradient-to-r from-[#0B0A0B] data-[correct=true]:from-[#161204] to-[#0B0A0A] data-[correct=true]:to-[#161204] focus:to-[#330707] data-[correct=true]:focus:to-[#332905] text-white data-[correct=true]:text-[#FFE867] border border-[#323232] focus:border-[#FF3D3D] data-[correct=true]:focus:border-[#CDA948] rounded-2xl outline-none"
									type="text"
									data-correct={choiceId === 0}
									value={choice}
									onInput={(input) =>
										setQuestions((oldQuestions) =>
											oldQuestions.with(
												currentQuestionId,
												{
													...currentQuestion,
													choices: currentQuestion
														.choices.with(
															choiceId,
															input.currentTarget
																.value,
														),
												},
											)
										)}
								/>
								{choiceId !== 0 && (
									<div class="opacity-0 peer-focus:opacity-100 absolute right-4">
										<button
											class="flex items-center"
											type="button"
											onClick={() =>
												setQuestions((oldQuestions) =>
													oldQuestions.with(
														currentQuestionId,
														{
															...currentQuestion,
															choices:
																currentQuestion
																	.choices
																	.filter((
																		_,
																		choiceIndex,
																	) => choiceId !==
																		choiceIndex
																	),
														},
													)
												)}
										>
											<svg
												xmlns="http://www.w3.org/2000/svg"
												width="20"
												height="20"
												viewBox="0 0 24 24"
												fill="none"
												stroke="#FF2A2A"
												stroke-width="2"
												stroke-linecap="round"
												stroke-linejoin="round"
												class="lucide lucide-trash2-icon lucide-trash-2"
											>
												<path d="M10 11v6" />
												<path d="M14 11v6" />
												<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
												<path d="M3 6h18" />
												<path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
											</svg>
										</button>
									</div>
								)}
							</div>
						))}
						<button
							class="flex items-center gap-1 mt-2 text-[#B8B8B8] hover:text-white text-sm disabled:opacity-25"
							type="button"
							disabled={currentQuestion.choices.length >= 5}
							onClick={() =>
								setQuestions((oldQuestions) =>
									oldQuestions.with(currentQuestionId, {
										...currentQuestion,
										choices: [
											...currentQuestion.choices,
											`Choice ${
												currentQuestion.choices.length +
												1
											}`,
										],
									})
								)}
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="lucide lucide-plus-icon lucide-plus"
							>
								<path d="M5 12h14" />
								<path d="M12 5v14" />
							</svg>
							<p>Add Choice</p>
						</button>
					</div>
				</div>
			)}
			<div class="flex justify-between w-full p-5 backdrop-blur-md absolute top-0">
				<a
					class="flex items-center gap-2 p-2 pr-3 bg-[#0B0A0B] text-[#B8B8B8] hover:text-white border border-[#1E1E1E] hover:border-[#9D9D9D] rounded-full transition-all ease-in-out duration-300"
					href={`/classrooms/${archive.classroomId}/archives`}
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
					<p class="font-[Poppins] font-semibold text-sm">
						{archive.name}
					</p>
				</a>
				<button
					class="flex items-center gap-2 px-4 py-2 bg-linear-to-b from-[#0A0B0A] to-[#0A0B0A] hover:to-[#073707] text-[#24DA24] border border-[#1E1E1E] hover:border-[#34873E] rounded-xl disabled:opacity-50 transition-all ease-in-out duration-300"
					type="button"
					disabled={saving}
					onClick={() => saveQuestions()}
				>
					{!saving
						? (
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
								class="lucide lucide-save-icon lucide-save"
							>
								<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
								<path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
								<path d="M7 3v4a1 1 0 0 0 1 1h7" />
							</svg>
						)
						: (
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
								class="lucide lucide-loader-circle-icon lucide-loader-circle"
							>
								<path d="M21 12a9 9 0 1 1-6.219-8.56" />
							</svg>
						)}
					<p class="font-[Poppins] font-semibold text-sm">
						{!saving ? "Save" : "Saving"}
					</p>
				</button>
			</div>
			<div class="flex justify-between w-full p-5 font-[Poppins] font-semibold text-sm backdrop-blur-md absolute bottom-0">
				<button
					class="flex items-center gap-2 p-2 pr-3 bg-[#0B0A0B] text-[#B8B8B8] hover:text-white border border-[#1E1E1E] hover:border-[#9D9D9D] rounded-2xl disabled:opacity-50 transition-all ease-in-out duration-300"
					type="button"
					disabled={currentQuestionId < 1}
					onClick={() =>
						setCurrentQuestionId((currentId) => currentId - 1)}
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
				<div class="flex items-center gap-2 px-3 py-2 bg-linear-to-b from-[#0B0A0B] to-[#0B0A0B] hover:to-[#160416] text-white border border-[#1E1E1E] hover:border-[#9D9D9D] rounded-2xl transition-all ease-in-out duration-300">
					<button
						type="button"
						onClick={() => {
							setQuestions((
								oldQuestions,
							) => [...oldQuestions, {
								question: "Question here",
								choices: [
									"Correct choice",
									"Wrong choice",
									"This one incorrect too",
								],
							}]);
							setCurrentQuestionId(questions.length);
						}}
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
							class="lucide lucide-plus-icon lucide-plus"
						>
							<path d="M5 12h14" />
							<path d="M12 5v14" />
						</svg>
					</button>
					<p>
						{questions.length > 0
							? `${currentQuestionId + 1} / ${questions.length}`
							: "Add Questions"}
					</p>
					{currentQuestion && (
						<button
							type="button"
							onClick={() => {
								setQuestions((oldQuestions) =>
									oldQuestions.filter((_, questionIndex) =>
										currentQuestionId !== questionIndex
									)
								);

								if (
									currentQuestionId === (questions.length - 1)
								) {
									setCurrentQuestionId(questions.length - 1);
								}
							}}
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#FF2A2A"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="lucide lucide-trash2-icon lucide-trash-2"
							>
								<path d="M10 11v6" />
								<path d="M14 11v6" />
								<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
								<path d="M3 6h18" />
								<path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
							</svg>
						</button>
					)}
				</div>
				<button
					class="flex items-center gap-2 p-2 pl-3 bg-[#0B0A0B] text-[#B8B8B8] hover:text-white border border-[#1E1E1E] hover:border-[#9D9D9D] rounded-2xl disabled:opacity-50 transition-all ease-in-out duration-300"
					type="button"
					disabled={currentQuestionId >= (questions.length - 1)}
					onClick={() =>
						setCurrentQuestionId((currentId) => currentId + 1)}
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
	);
}

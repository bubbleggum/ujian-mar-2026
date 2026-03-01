import { Dispatch, StateUpdater, useState } from "preact/hooks";
import { ExamArchive } from "../../../../../utils/exam.ts";
import { APIPublishExamPayload } from "../../../../api/classrooms/[classroomId]/exams/index.ts";

interface Props {
	archive: ExamArchive;
}

export function PublishArchive({ archive }: Props) {
	const [showModal, setShowModal] = useState(false);
	const [publishing, setPublishing] = useState(false);
	const [title, setTitle] = useState("");
	const [duration, setDuration] = useState<number | null>(null);

	async function publishExam() {
		setPublishing(true);

		const response = await fetch(
			`/api/classrooms/${archive.classroomId}/exams`,
			{
				method: "POST",
				body: JSON.stringify(
					{
						name: title,
						archiveId: archive.id,
						duration,
					} satisfies APIPublishExamPayload,
				),
			},
		);

		if (response.ok) {
			globalThis.location.href =
				`/classrooms/${archive.classroomId}/exams`;
		}

		setPublishing(false);
	}

	return (
		<>
			<button
				class="flex items-center justify-center w-full h-9 bg-linear-to-b from-[#CDA948] hover:from-[#0D0B03] to-[#CDA948] hover:to-[#2A2105] text-[#1F1906] hover:text-[#CDA948] border hover:border-[#877134] rounded-xl transition-all ease-in-out duration-200"
				type="button"
				onClick={() => setShowModal(true)}
			>
				<p class="font-semibold">Publish</p>
			</button>
			{showModal && (
				<div class="fixed inset-0 flex justify-center items-center backdrop-blur-md">
					<div class="flex flex-col p-5 gap-4 w-full max-w-96 bg-gradient-to-r from-[#0B0A0B] to-[#160416] font-[Outfit] border border-[#323232] rounded-2xl">
						<div class="flex justify-between">
							<div class="flex flex-col">
								<p class="font-bold text-white text-sm">
									Publish Exam
								</p>
								<p class="font-bold text-[#B8B8B8] text-xs">
									Make this exam available to your students
								</p>
							</div>
							<div>
								<button
									type="button"
									onClick={() => setShowModal(false)}
								>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="20"
										height="20"
										viewBox="0 0 24 24"
										fill="none"
										stroke="white"
										stroke-width="2.25"
										stroke-linecap="round"
										stroke-linejoin="round"
										class="lucide lucide-x-icon lucide-x"
									>
										<path d="M18 6 6 18" />
										<path d="m6 6 12 12" />
									</svg>
								</button>
							</div>
						</div>
						<input
							class="flex justify-center px-4 py-2 bg-[#0B0A0B] font-[Outfit] text-[#B8B8B8] border border-[#323232] rounded-xl outline-none"
							value={title}
							onInput={(input) =>
								setTitle(input.currentTarget.value)}
						/>
						<div class="flex flex-col mt-2">
							<p class="font-bold text-white text-sm">
								Set Timer
							</p>
							<p class="font-bold text-[#B8B8B8] text-xs">
								Close exam submissions after certain of time
							</p>
							<div class="flex gap-2 mt-1 font-medium">
								<Duration
									label="15m"
									duration={15}
									durationState={duration}
									setDurationState={setDuration}
								/>
								<Duration
									label="30m"
									duration={30}
									durationState={duration}
									setDurationState={setDuration}
								/>
								<Duration
									label="1h"
									duration={60}
									durationState={duration}
									setDurationState={setDuration}
								/>
								<Duration
									label="2h"
									duration={120}
									durationState={duration}
									setDurationState={setDuration}
								/>
								<Duration
									label="5h"
									duration={300}
									durationState={duration}
									setDurationState={setDuration}
								/>
							</div>
						</div>
						<button
							class="flex items-center justify-center w-full py-2 gap-2 bg-linear-to-b from-[#0D0B03] to-[#0D0B03] hover:to-[#2A2105] text-[#FFE867] border border-[#877134] hover:border-[#FFE867] rounded-xl disabled:opacity-50 transition-all ease-in-out duration-200"
							type="button"
							disabled={publishing || title.length < 1}
							onClick={() => publishExam()}
						>
							<p class="font-semibold">Publish</p>
						</button>
					</div>
				</div>
			)}
		</>
	);
}

export function Duration(
	{ label, duration, durationState, setDurationState }: {
		label: string;
		duration: number;
		durationState: number | null;
		setDurationState: Dispatch<StateUpdater<number | null>>;
	},
) {
	const selected = duration === durationState;

	return (
		<button
			class="flex grow items-center justify-center py-2 bg-gradient-to-b from-[#0B0A0B] to-[#160416] data-[selected=true]:to-[#2A2105] text-[#D9D9D9] data-[selected=true]:text-[#CDA948] border border-[#323232] hover:border-[#D9D9D9] data-[selected=true]:hover:border-[#CDA948] rounded-2xl"
			type="button"
			data-selected={selected}
			onClick={() => setDurationState(selected ? null : duration)}
		>
			<p>{label}</p>
		</button>
	);
}

import { useState } from "preact/hooks";
import { APICreateArchivePayload } from "../../../../api/classrooms/[classroomId]/archives/index.ts";
import { ExamArchive } from "../../../../../utils/exam.ts";

interface Props {
	classroomId: string;
}

export function NewArchive({ classroomId }: Props) {
	const [open, setOpen] = useState(false);
	const [name, setName] = useState("");
	const [creating, setCreating] = useState(false);

	async function createArchive() {
		setCreating(true);

		const response = await fetch(
			`/api/classrooms/${classroomId}/archives`,
			{
				method: "POST",
				body: JSON.stringify(
					{ name } satisfies APICreateArchivePayload,
				),
			},
		);

		if (response.ok) {
			const newArchive: ExamArchive = await response.json();
			globalThis.location.href =
				`/classrooms/${classroomId}/archives/${newArchive.id}`;
		}

		setCreating(false);
	}

	return (
		<>
			<button
				class="flex items-center px-3 py-2 gap-1 bg-linear-to-b from-[#0D0B03] to-[#0D0B03] hover:to-[#2A2105] text-[#FFE867] border border-[#877134] rounded-xl transition-all ease-in-out duration-200"
				type="button"
				onClick={() => setOpen(true)}
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="20"
					height="20"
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
				<p class="font-[Outfit] font-medium text-sm">New Archive</p>
			</button>
			{open && (
				<div class="fixed inset-0 flex justify-center items-center backdrop-blur-md">
					<div class="flex flex-col p-5 gap-4 w-full max-w-96 bg-gradient-to-r from-[#0B0A0B] to-[#160416] font-[Outfit] border border-[#323232] rounded-2xl">
						<div class="flex justify-between">
							<div class="flex flex-col">
								<p class="font-bold text-white text-sm">
									Create new archive
								</p>
								<p class="font-bold text-[#B8B8B8] text-xs">
									Name this archive file
								</p>
							</div>
							<div>
								<button
									type="button"
									onClick={() => setOpen(false)}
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
							value={name}
							onInput={(input) =>
								setName(input.currentTarget.value)}
						/>
						<button
							class="flex justify-center items-center bg-[#CDA948] hover:bg-[#1F1906] text-[#1F1906] hover:text-[#CDA948] border border-[#CDA948] py-2 mt-0 rounded-xl disabled:opacity-25 transition-all ease-in-out duration-200"
							type="button"
							disabled={creating || name.length < 1}
							onClick={() => createArchive()}
						>
							<p class="font-[Outfit] font-bold text-sm">
								Create
							</p>
						</button>
					</div>
				</div>
			)}
		</>
	);
}

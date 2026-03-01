import { define } from "../../../utils/core.ts";

export default define.page((ctx) => {
	const classroom = ctx.state.classroom!;

	return (
		<div class="flex flex-col h-dvh gap-5 p-5 bg-linear-to-br from-[#0B0A0B] to-[#160416] select-none">
			<div class="flex">
				<a
					class="flex items-center gap-2 p-2 pr-3 bg-[#0B0A0B] text-[#B8B8B8] hover:text-white border border-[#1E1E1E] hover:border-[#9D9D9D] rounded-full transition-all ease-in-out duration-300"
					href="/"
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
						{classroom.name}
					</p>
				</a>
			</div>
			<div class="flex flex-col md:flex-row grow gap-3 overflow-y-auto">
				<div class="flex md:flex-col items-center md:items-start gap-3 md:p-4 md:bg-[#0B0A0B] md:border border-[#1E1E1E] rounded-2xl">
					<a
						class="flex group justify-center md:justify-start items-center gap-2 p-3 pl-2 md:py-1 w-full md:grow-0 bg-linear-to-br from-[#0B0A0B] to-[#0B0A0B] aria-[current]:to-[#160416] md:aria-[current]:to-[#0B0A0B] text-[#9D9D9D] aria-[current]:text-white hover:text-white border md:border-0 border-[#1E1E1E] rounded-2xl"
						href={`/classrooms/${classroom.id}/exams`}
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
							class="lucide lucide-clipboard-list-icon lucide-clipboard-list"
						>
							<rect
								width="8"
								height="4"
								x="8"
								y="2"
								rx="1"
								ry="1"
							/>
							<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
							<path d="M12 11h4" />
							<path d="M12 16h4" />
							<path d="M8 11h.01" />
							<path d="M8 16h.01" />
						</svg>
						<p class="font-[Outfit] font-semibold text-[0px] md:text-sm group-aria-[current]:text-sm">
							Exams
						</p>
					</a>
					<a
						class="flex group justify-center md:justify-start items-center gap-2 p-3 pl-2 md:py-1 w-full md:grow-0 bg-linear-to-br from-[#0B0A0B] to-[#0B0A0B] aria-[current]:to-[#160416] md:aria-[current]:to-[#0B0A0B] text-[#9D9D9D] aria-[current]:text-white hover:text-white border md:border-0 border-[#1E1E1E] rounded-2xl"
						href={`/classrooms/${classroom.id}/members`}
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
							class="lucide lucide-users-round-icon lucide-users-round"
						>
							<path d="M18 21a8 8 0 0 0-16 0" />
							<circle cx="10" cy="8" r="5" />
							<path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
						</svg>
						<p class="font-[Outfit] font-semibold text-[0px] md:text-sm group-aria-[current]:text-sm">
							Members
						</p>
					</a>
					{classroom.member.role !== "student" && (
						<a
							class="flex group justify-center md:justify-start items-center gap-2 p-3 pl-2 md:py-1 w-full md:grow-0 bg-linear-to-br from-[#0B0A0B] to-[#0B0A0B] aria-[current]:to-[#160416] md:aria-[current]:to-[#0B0A0B] text-[#9D9D9D] aria-[current]:text-white hover:text-white border md:border-0 border-[#1E1E1E] rounded-2xl"
							href={`/classrooms/${classroom.id}/archives`}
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
								class="lucide lucide-archive-icon lucide-archive"
							>
								<rect
									width="20"
									height="5"
									x="2"
									y="3"
									rx="1"
								/>
								<path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
								<path d="M10 12h4" />
							</svg>
							<p class="font-[Outfit] font-semibold text-[0px] md:text-sm group-aria-[current]:text-sm">
								Archives
							</p>
						</a>
					)}
				</div>
				<div class="grow bg-[#0B0A0B] border border-[#1E1E1E] rounded-2xl overflow-y-auto">
					<ctx.Component />
				</div>
			</div>
		</div>
	);
});

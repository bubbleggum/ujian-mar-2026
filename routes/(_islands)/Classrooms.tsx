import { useState } from "preact/hooks";
import { ClassroomWithHomeroom } from "../../utils/classroom.ts";

export function Classrooms(
	{ classrooms }: { classrooms: ClassroomWithHomeroom[] },
) {
	const [query, setQuery] = useState("");

	return (
		<>
			<div class="flex justify-between items-center w-full font-[Outfit]">
				<div class="flex items-center gap-3 w-full max-w-64 relative">
					<input
						class="peer bg-[#0B0A0B] border border-[#323232] focus:border-[#9D9D9D] w-full h-10 text-white text-sm placeholder:text-[#9D9D9D] pl-10 focus:pl-3 pr-3 focus:pr-10 rounded-2xl outline-none transition-all ease-in-out duration-300"
						name="query"
						type="text"
						placeholder="Search classrooms..."
						value={query}
						onInput={(input) => setQuery(input.currentTarget.value)}
					/>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="#9D9D9D"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="lucide lucide-search-icon lucide-search absolute left-3 peer-focus:left-0 peer-focus:size-0 peer-focus:opacity-0 transition-all ease-in-out duration-300"
					>
						<path d="m21 21-4.34-4.34" />
						<circle cx="11" cy="11" r="8" />
					</svg>
				</div>
				<div>
					<a
						class="flex justify-center items-center gap-2 h-10 px-3 bg-linear-to-b from-[#0B0A0B] to-[#160416] border border-[#3D2543] hover:border-[#9D9D9D] rounded-2xl transition-all ease-in-out duration-300"
						href="/new"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="white"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="lucide lucide-plus-icon lucide-plus"
						>
							<path d="M5 12h14" />
							<path d="M12 5v14" />
						</svg>
						<p class="hidden md:flex font-semibold text-white text-sm">
							New Classroom
						</p>
					</a>
				</div>
			</div>
			<div class="flex flex-col grow gap-3 p-5 bg-[#0B0A0B] border border-[#323232] rounded-xl overflow-y-auto">
				{classrooms.filter((classroom) =>
					classroom.name.toLowerCase().startsWith(
						query.trim().toLowerCase(),
					)
				).map((classroom) => (
					<ClassroomItem key={classroom.id} classroom={classroom} />
				))}
			</div>
		</>
	);
}

function ClassroomItem({ classroom }: { classroom: ClassroomWithHomeroom }) {
	return (
		<div class="flex flex-col group gap-5 p-5 w-full bg-linear-to-b from-[#0B0A0B] to-[#0B0A0B] hover:to-[#100610] border border-[#323232] hover:border-[#B8B8B8] rounded-xl transition-all ease-in-out duration-300">
			<div class="flex flex-col font-[Outfit]">
				<p class="font-bold text-white">{classroom.name}</p>
				<p class="font-semibold text-[#D9D9D9] text-sm">
					by {classroom.homeroom?.username ?? "unknown"}
				</p>
			</div>
			<div>
				<a
					class="flex w-40 justify-center items-center gap-1 px-3 py-1 text-white bg-[#140C14] group-hover:bg-[#0B0A0B] border border-[#1B1B1B] rounded-xl transition-all ease-in-out duration-300"
					href={`/classrooms/${classroom.id}/exams`}
				>
					<p class="font-[Outfit] font-medium text-sm">
						Go To Classroom
					</p>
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
						class="lucide lucide-chevron-right-icon lucide-chevron-right"
					>
						<path d="m9 18 6-6-6-6" />
					</svg>
				</a>
			</div>
		</div>
	);
}

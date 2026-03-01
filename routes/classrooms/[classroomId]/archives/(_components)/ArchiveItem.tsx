import { PublishArchive } from "../(_islands)/PublishArchive.tsx";
import { ExamArchive } from "../../../../../utils/exam.ts";
import { timeAgo } from "@egamagz/time-ago";

interface Props {
	archive: ExamArchive;
}

export function ArchiveItem({ archive }: Props) {
	return (
		<div class="flex flex-col justify-end gap-2 p-3 min-w-56 h-full bg-linear-to-b from-[#0B0A0B] to-[#161204] font-[Outfit] border border-[#1B1B1B] hover:border-[#CDA948] rounded-3xl transition-all ease-in-out duration-200">
			<div class="flex flex-col font-semibold">
				<p class="text-white text-2xl">{archive.name}</p>
				<p class="text-[#CEAD53] text-xs">
					Last edited {timeAgo(new Date(archive.lastEditedAt))}
				</p>
			</div>
			<div class="flex gap-2">
				<a
					href={`/classrooms/${archive.classroomId}/archives/${archive.id}`}
					class="flex justify-center items-center w-full h-9 bg-linear-to-b from-[#0B0A0B] to-[#0B0A0B] hover:to-[#2B082B] border border-[#9F3FB2] rounded-xl transition-all ease-in-out duration-200"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="#B059C5"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="lucide lucide-square-pen-icon lucide-square-pen"
					>
						<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
						<path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
					</svg>
				</a>
				<button
					class="flex justify-center items-center w-full h-9 bg-linear-to-b from-[#0C0202] to-[#0C0202] hover:to-[#330707] border border-[#FF3D3D] rounded-xl transition-all ease-in-out duration-200"
					type="button"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="#FF3D3D"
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
			<PublishArchive archive={archive} />
		</div>
	);
}

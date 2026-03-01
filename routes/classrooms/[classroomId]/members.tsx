import { page } from "fresh";
import {
	createInvite,
	fetchInviteClassroom,
	fetchMembers,
} from "../../../utils/classroom.ts";
import { define } from "../../../utils/core.ts";
import { MemberItem } from "./(_islands)/MemberItem.tsx";
import { InviteModal } from "./(_islands)/InviteModal.tsx";

export const handler = define.handlers({
	async GET(ctx) {
		const classroom = ctx.state.classroom!;
		const inviteCode = await fetchInviteClassroom(classroom.id) ??
			await createInvite(classroom.id);
		const members = await fetchMembers(classroom.id);

		return page({ classroomId: classroom.id, inviteCode, members });
	},
});

export default define.page<typeof handler>((ctx) => {
	const { classroomId, inviteCode, members } = ctx.data;
	const isHomeroom = ctx.state.classroom!.member.role === "homeroom";

	return (
		<div class="flex flex-col divide-y divide-[#1E1E1E] relative">
			<div class="flex justify-between items-center gap-3 p-3 bg-[#0B0A0B] font-[Outfit] sticky top-0">
				<form
					method="GET"
					class="flex items-center w-full max-w-64 relative"
				>
					<input
						class="peer bg-[#0B0A0B] border border-[#323232] focus:border-[#9D9D9D] w-full h-10 font-medium text-white text-sm placeholder:text-[#9D9D9D] pl-10 focus:pl-3 pr-3 focus:pr-10 rounded-2xl outline-none transition-all ease-in-out duration-300"
						name="query"
						type="text"
						placeholder="Search members..."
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
					<button
						class="absolute right-3 size-0 peer-focus:size-5 opacity-0 peer-focus:opacity-100 transition-all ease-in-out duration-300"
						type="submit"
					>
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
							class="lucide lucide-arrow-right-icon lucide-arrow-right size-full"
						>
							<path d="M5 12h14" />
							<path d="m12 5 7 7-7 7" />
						</svg>
					</button>
				</form>
				{isHomeroom && (
					<InviteModal
						classroomId={classroomId}
						initialInviteCode={inviteCode}
					/>
				)}
			</div>
			<div class="flex flex-col grow gap-3 p-3">
				{members.map((member) => (
					<MemberItem
						key={member.userId}
						classroomId={classroomId}
						member={member}
						moderatable={isHomeroom && member.role !== "homeroom"}
					/>
				))}
			</div>
		</div>
	);
});

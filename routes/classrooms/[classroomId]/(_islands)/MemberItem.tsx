import { useState } from "preact/hooks";
import {
	EditMemberData,
	Member,
	MemberRole,
} from "../../../../utils/classroom.ts";
import { User } from "../../../../utils/user.ts";

interface Props {
	classroomId: string;
	member: Member & { user: User };
	moderatable: boolean;
}

export function MemberItem({ classroomId, member, moderatable }: Props) {
	const [open, setOpen] = useState(false);
	const [moderating, setModerating] = useState(false);
	const [showBanModal, setShowBanModal] = useState(false);
	const [banReason, setBanReason] = useState("");

	async function banMember() {
		if (banReason.length > 0) {
			setModerating(true);

			const response = await fetch(
				`/api/classrooms/${classroomId}/bans/${member.userId}`,
				{
					method: "POST",
					body: JSON.stringify({ reason: banReason }),
				},
			);

			if (response.ok) {
				globalThis.location.reload();
			}

			setModerating(false);
		}
	}

	async function kickMember() {
		setModerating(true);

		const response = await fetch(
			`/api/classrooms/${classroomId}/members/${member.userId}`,
			{
				method: "DELETE",
			},
		);

		if (response.ok) {
			globalThis.location.reload();
		}

		setModerating(false);
	}

	async function switchRole(role: Exclude<MemberRole, "homeroom">) {
		setModerating(true);

		const response = await fetch(
			`/api/classrooms/${classroomId}/members/${member.userId}`,
			{
				method: "PATCH",
				body: JSON.stringify({ role } satisfies EditMemberData),
			},
		);

		if (response.ok) {
			globalThis.location.reload();
		}

		setModerating(false);
	}

	return (
		<>
			<button
				class="flex items-center p-3 gap-3 bg-gradient-to-b from-[#0B0A0B] to-[#0B0A0B] hover:to-[#160416] text-[#B8B8B8] hover:text-white border border-[#1E1E1E] hover:border-[#3D2543] rounded-xl transition-all ease-in-out duration-200"
				type="button"
				onClick={() => setOpen(true)}
			>
				<div class="bg-white size-8 rounded-full overflow-hidden"></div>
				<p class="font-[Outfit] font-bold">{member.user.username}</p>
			</button>
			{open && (
				<div class="fixed inset-0 flex justify-center items-center backdrop-blur-md">
					<div class="flex flex-col p-3 gap-3 w-full max-w-96 bg-gradient-to-r from-[#0B0A0B] to-[#160416] font-[Outfit] border border-[#323232] rounded-2xl">
						<div class="flex justify-between">
							<div class="flex items-center gap-3">
								<img
									class="size-8 rounded-full"
									src="/avatar.png"
								/>
								<div class="flex flex-col">
									<p class="font-bold text-white text-sm">
										{member.nickname ??
											member.user.username}
									</p>
									<p class="font-bold text-[#B8B8B8] text-xs">
										{member.user.username}
									</p>
								</div>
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
						{moderatable && (
							<div class="flex flex-col gap-3">
								<div class="flex gap-3 text-xs">
									<button
										class="flex items-center justify-center w-full py-2 gap-2 bg-linear-to-b from-[#0C0202] to-[#0C0202] hover:to-[#330707] text-[#FF3D3D] border border-[#CF1E1E] hover:border-[#FF3D3D] rounded-xl disabled:opacity-50 transition-all ease-in-out duration-200"
										type="button"
										disabled={moderating}
										onClick={() => kickMember()}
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
											class="lucide lucide-user-round-minus-icon lucide-user-round-minus"
										>
											<path d="M2 21a8 8 0 0 1 13.292-6" />
											<circle cx="10" cy="8" r="5" />
											<path d="M22 19h-6" />
										</svg>
										<p class="font-semibold">Kick</p>
									</button>
									<button
										class="flex items-center justify-center w-full py-2 gap-2 bg-linear-to-b from-[#0C0202] to-[#0C0202] hover:to-[#330707] text-[#FF3D3D] border border-[#CF1E1E] hover:border-[#FF3D3D] rounded-xl disabled:opacity-50 transition-all ease-in-out duration-200"
										type="button"
										disabled={moderating}
										onClick={() => setShowBanModal(true)}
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
											class="lucide lucide-gavel-icon lucide-gavel"
										>
											<path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381" />
											<path d="m16 16 6-6" />
											<path d="m21.5 10.5-8-8" />
											<path d="m8 8 6-6" />
											<path d="m8.5 7.5 8 8" />
										</svg>
										<p class="font-semibold">Ban</p>
									</button>
								</div>
								<div class="flex flex-col gap-2">
									<button
										class="flex group justify-between items-center px-4 py-3 bg-linear-to-b from-[#09080A] to-[#09080A] hover:to-[#2B2618] data-[selected=true]:to-[#2B2618] text-[#FFE867] border border-[#877134] hover:border-[#CDA948] data-[selected=true]:border-[#CDA948] rounded-xl transition-all ease-in-out duration-200"
										type="button"
										data-selected={member.role ===
											"teacher"}
										disabled={moderating ||
											member.role === "teacher"}
										onClick={() => switchRole("teacher")}
									>
										<div class="flex gap-3 items-center">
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
												class="lucide lucide-sparkles-icon lucide-sparkles"
											>
												<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
												<path d="M20 2v4" />
												<path d="M22 4h-4" />
												<circle cx="4" cy="20" r="2" />
											</svg>
											<div class="flex flex-col items-start font-[Outfit]">
												<p class="font-bold text-sm">
													Teacher
												</p>
												<p class="font-medium text-[#CDA948] text-xs">
													Can create and publish exams
												</p>
											</div>
										</div>
										<div class="px-3 py-1 bg-[#160904] text-[#F0C243] text-[10px] font-medium rounded-full opacity-0 group-data-[selected=true]:opacity-100">
											<p>SELECTED</p>
										</div>
									</button>
									<button
										class="flex group justify-between items-center px-4 py-3 bg-linear-to-b from-[#09080A] to-[#09080A] hover:to-[#160416] data-[selected=true]:to-[#160416] text-[#B059C5] border border-[#793487] hover:border-[#B059C5] data-[selected=true]:border-[#B059C5] rounded-xl transition-all ease-in-out duration-200"
										type="button"
										data-selected={member.role ===
											"student"}
										disabled={moderating ||
											member.role === "student"}
										onClick={() => switchRole("student")}
									>
										<div class="flex gap-3 items-center">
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
												class="lucide lucide-clover-icon lucide-clover"
											>
												<path d="M16.17 7.83 2 22" />
												<path d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12" />
												<path d="m7.83 7.83 8.34 8.34" />
											</svg>
											<div class="flex flex-col items-start font-[Outfit]">
												<p class="font-bold text-sm">
													Student
												</p>
												<p class="font-medium text-[#9826B4] text-xs">
													Can submit exam given by
													teachers
												</p>
											</div>
										</div>
										<div class="px-3 py-1 bg-[#1D051F] text-[#F043E5] text-[10px] font-medium rounded-full opacity-0 group-data-[selected=true]:opacity-100">
											<p>SELECTED</p>
										</div>
									</button>
								</div>
							</div>
						)}
					</div>
				</div>
			)}
			{showBanModal && (
				<div class="fixed inset-0 flex justify-center items-center backdrop-blur-md">
					<div class="flex flex-col p-5 gap-4 w-full max-w-96 bg-gradient-to-r from-[#0B0A0B] to-[#160416] font-[Outfit] border border-[#323232] rounded-2xl">
						<div class="flex justify-between">
							<div class="flex flex-col">
								<p class="font-bold text-white text-sm">
									Ban {member.user.username}
								</p>
								<p class="font-bold text-[#B8B8B8] text-xs">
									Give reason for this ban
								</p>
							</div>
							<div>
								<button
									type="button"
									onClick={() => setShowBanModal(false)}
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
							value={banReason}
							onInput={(input) =>
								setBanReason(input.currentTarget.value)}
						/>
						<button
							class="flex items-center justify-center w-full py-2 gap-2 bg-linear-to-b from-[#0C0202] to-[#0C0202] hover:to-[#330707] text-[#FF3D3D] border border-[#CF1E1E] hover:border-[#FF3D3D] rounded-xl disabled:opacity-50 transition-all ease-in-out duration-200"
							type="button"
							disabled={moderating || banReason.length < 1}
							onClick={() => banMember()}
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
								class="lucide lucide-gavel-icon lucide-gavel"
							>
								<path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381" />
								<path d="m16 16 6-6" />
								<path d="m21.5 10.5-8-8" />
								<path d="m8 8 6-6" />
								<path d="m8.5 7.5 8 8" />
							</svg>
							<p class="font-semibold">Ban</p>
						</button>
					</div>
				</div>
			)}
		</>
	);
}

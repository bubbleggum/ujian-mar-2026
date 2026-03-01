import { useEffect, useState } from "preact/hooks";
import { APICreateInviteResult } from "../../../api/classrooms/[classroomId]/invite.ts";

interface Props {
	classroomId: string;
	initialInviteCode: string;
}

export function InviteModal({ classroomId, initialInviteCode }: Props) {
	const [open, setOpen] = useState(false);
	const [inviteCode, setInviteCode] = useState(initialInviteCode);
	const [copied, setCopied] = useState(false);
	const [renew, setRenew] = useState(false);

	useEffect(() => {
		if (copied) {
			const timeout = setTimeout(() => setCopied(false), 3_000);
			return () => clearTimeout(timeout);
		}
	}, [copied]);

	async function copyInvite() {
		await navigator.clipboard.writeText(inviteCode);
		setCopied(true);
	}

	async function renewInvite() {
		setRenew(true);

		const response = await fetch(
			`/api/classrooms/${classroomId}/invite`,
			{
				method: "PUT",
			},
		);

		if (response.ok) {
			const newInvite: APICreateInviteResult = await response.json();
			setInviteCode(newInvite.inviteCode);
		}

		setRenew(false);
		setCopied(false);
	}

	return (
		<>
			<button
				class="flex justify-center items-center gap-3 h-10 px-4 bg-linear-to-b from-[#0B0A0B] to-[#160416] text-white border border-[#3D2543] hover:border-[#9D9D9D] rounded-2xl transition-all ease-in-out duration-300"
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
					class="lucide lucide-send-horizontal-icon lucide-send-horizontal"
				>
					<path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" />
					<path d="M6 12h16" />
				</svg>
				<p class="hidden md:flex font-semibold text-sm">
					Invite Members
				</p>
			</button>
			{open && (
				<div class="fixed inset-0 flex justify-center items-center backdrop-blur-md">
					<div class="flex flex-col p-5 gap-4 w-full max-w-96 bg-gradient-to-r from-[#0B0A0B] to-[#160416] font-[Outfit] border border-[#323232] rounded-2xl">
						<div class="flex justify-between">
							<div class="flex flex-col">
								<p class="font-bold text-white text-sm">
									Invite Peoples
								</p>
								<p class="font-bold text-[#B8B8B8] text-xs">
									Share invite code with your teachers and
									students
								</p>
							</div>
							<div>
								<button
									type="button"
									onClick={() => {
										setOpen(false);
										setCopied(false);
									}}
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
						<div class="flex justify-center py-2 bg-[#0B0A0B] font-mono text-[#B8B8B8] border border-[#323232] rounded-xl">
							{inviteCode}
						</div>
						<div class="flex gap-3 text-xs">
							<button
								class="flex items-center justify-center w-full py-2 gap-2 bg-linear-to-b from-[#0D0B03] data-[copied=true]:from-[#030D03] to-[#0D0B03] data-[copied=true]:to-[#030D03] hover:to-[#2A2105] data-[copied=true]:hover:to-[#073707] text-[#FFE867] data-[copied=true]:text-[#67FF67] border border-[#51431B] data-[copied=true]:border-[#14531B] hover:border-[#877134] data-[copied=true]:hover:border-[#34873E] rounded-xl disabled:opacity-50 transition-all ease-in-out duration-200"
								type="button"
								disabled={renew}
								data-copied={copied}
								onClick={() => copyInvite()}
							>
								{!copied
									? (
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
											class="lucide lucide-copy-icon lucide-copy"
										>
											<rect
												width="14"
												height="14"
												x="8"
												y="8"
												rx="2"
												ry="2"
											/>
											<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
										</svg>
									)
									: (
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
											class="lucide lucide-check-icon lucide-check"
										>
											<path d="M20 6 9 17l-5-5" />
										</svg>
									)}
								<p class="font-semibold">
									{!copied ? "Copy" : "Copied"}
								</p>
							</button>
							<button
								class="flex items-center justify-center w-full py-2 gap-2 bg-linear-to-b from-[#0B0A0B] to-[#0B0A0B] hover:to-[#2B082B] text-[#B059C5] border border-[#5E2868] hover:border-[#9F3FB2] rounded-xl disabled:opacity-50 transition-all ease-in-out duration-200"
								type="button"
								disabled={renew}
								onClick={() => renewInvite()}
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
								<p class="font-semibold">Renew</p>
							</button>
						</div>
					</div>
				</div>
			)}
		</>
	);
}

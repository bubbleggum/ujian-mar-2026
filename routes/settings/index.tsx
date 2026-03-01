import { page } from "fresh";
import { define } from "../../utils/core.ts";
import { ChangeProfile } from "./(_islands)/ChangeProfile.tsx";

export const handler = define.handlers({
	GET(ctx) {
		const { user } = ctx.state;

		if (!user) {
			return ctx.redirect("/login");
		} else {
			return page({ user });
		}
	},
});

export default define.page<typeof handler>((ctx) => {
	const { user } = ctx.data;

	return (
		<div class="flex flex-col h-dvh px-5 bg-linear-to-br from-[#0B0A0B] to-[#160416] font-[Outfit] select-none">
			<div class="flex flex-col gap-5 py-5 overflow-y-auto no-scrollbar">
				<div class="flex">
					<a
						href="/"
						class="flex items-center pl-4 pr-6 py-2 gap-2 bg-[#09080A] text-[#B8B8B8] border border-[#323232] hover:border-[#B8B8B8] rounded-xl transition-all ease-in-out duration-200"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.5"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="lucide lucide-chevron-left-icon lucide-chevron-left"
						>
							<path d="m15 18-6-6 6-6" />
						</svg>
						<p class="font-medium text-sm">Settings</p>
					</a>
				</div>
				<ChangeProfile user={user} />
			</div>
		</div>
	);
});

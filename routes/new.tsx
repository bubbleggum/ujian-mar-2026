import { page } from "fresh";
import { define } from "../utils/core.ts";
import { NewClassroom } from "../islands/NewClassroom.tsx";

export const handler = define.handlers({
	GET(ctx) {
		const { user } = ctx.state;

		if (!user) {
			return ctx.redirect("/login");
		} else {
			return page();
		}
	},
});

export default define.page((_ctx) => {
	return (
		<div class="flex flex-col h-dvh justify-center items-center gap-5 bg-linear-to-br from-[#0B0A0B] to-[#160416] select-none">
			<div class="flex items-center gap-2 text-[#9D9D9D] hover:text-white transition-all ease-in-out duration-300">
				<a class="flex justify-center items-center size-8" href="/">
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
						class="lucide lucide-chevron-left-icon lucide-chevron-left hover:size-8 transition-all ease-in-out duration-300"
					>
						<path d="m15 18-6-6 6-6" />
					</svg>
				</a>
				<p class="font-[Poppins] font-semibold">
					New Classroom
				</p>
			</div>
			<NewClassroom />
		</div>
	);
});

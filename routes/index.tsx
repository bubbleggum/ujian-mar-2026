import { page } from "fresh";
import { define } from "../utils/core.ts";
import { fetchJoinedClassrooms } from "../utils/classroom.ts";
import { Classrooms } from "./(_islands)/Classrooms.tsx";

export const handler = define.handlers({
	async GET(ctx) {
		const { user } = ctx.state;

		if (!user) {
			return ctx.redirect("/login");
		} else {
			const classrooms = await fetchJoinedClassrooms(user.id);
			return page({ classrooms, user });
		}
	},
});

export default define.page<typeof handler>((ctx) => {
	const { classrooms, user } = ctx.data;

	return (
		<div class="flex flex-col h-dvh gap-5 p-5 bg-linear-to-br from-[#0B0A0B] to-[#160416] select-none">
			<div class="flex justify-between items-center w-full">
				<p class="font-[Poppins] font-bold text-white">
					Good Morning, {user.username}! 👋
				</p>
				<a href="/settings">
					<img
						class="size-10 object-cover rounded-full pointer-events-none"
						src={user.avatar_url ?? "/avatar.png"}
					/>
				</a>
			</div>
			<Classrooms classrooms={classrooms} />
		</div>
	);
});

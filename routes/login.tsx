import { page } from "fresh";
import { define } from "../utils/core.ts";
import { LoginForm } from "../islands/LoginForm.tsx";
import { createSession, validateLogin } from "../utils/session.ts";
import { fetchHashedPassword, fetchUserByUsername } from "../utils/user.ts";
import { verify } from "@bronti/bcrypt";

export const handler = define.handlers({
	async POST(ctx) {
		const user = ctx.state.user;

		if (!user) {
			const { username, password } = await validateLogin(ctx.req);

			const fetchedUser = await fetchUserByUsername(username);

			if (fetchedUser) {
				const hashedPassword = await fetchHashedPassword(
					fetchedUser.id,
				);

				if (!hashedPassword) {
					throw new Error(
						`Can't find password for user: ${fetchedUser.username}`,
					);
				} else {
					const valid = verify(password, hashedPassword);

					if (valid) {
						return await createSession(fetchedUser.id);
					} else {
						return page({ username });
					}
				}
			} else {
				return page({ username });
			}
		} else {
			return ctx.redirect("/");
		}
	},
	GET(ctx) {
		const user = ctx.state.user;

		if (!user) {
			return page({ username: null });
		} else {
			return ctx.redirect("/");
		}
	},
});

export default define.page<typeof handler>((ctx) => {
	const { username } = ctx.data;

	return (
		<div class="flex flex-col h-dvh justify-center items-center gap-5 bg-linear-to-br from-[#0B0A0B] to-[#160416] select-none">
			<p class="text-white text-xl font-[Poppins] font-bold">
				Welcome Back!
			</p>
			<LoginForm
				initialUsername={username}
				label="Login"
			/>
		</div>
	);
});

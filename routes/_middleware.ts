import { getCookies } from "@std/http/cookie";
import { define } from "../utils/core.ts";
import { parseToken } from "../utils/session.ts";
import { fetchUser } from "../utils/user.ts";

export const handler = define.middleware(async (ctx) => {
	const cookies = getCookies(ctx.req.headers);
	const accessToken = cookies["access_token"];

	if (accessToken) {
		const parsedToken = await parseToken(accessToken);

		if (parsedToken.type === "access_token") {
			const user = await fetchUser(parsedToken.userId);

			if (user) {
				ctx.state.user = user;
			}
		}
	}

	return await ctx.next();
});

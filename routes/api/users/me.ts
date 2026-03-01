import { HttpError } from "fresh";
import { define } from "../../../utils/core.ts";
import { STATUS_CODE } from "@std/http/status";
import { editUser, EditUserSchema } from "../../../utils/user.ts";

export const handler = define.handlers({
	async PATCH(ctx) {
		const { user } = ctx.state;

		if (!user) {
			throw new HttpError(STATUS_CODE.Unauthorized);
		} else {
			const formData = await ctx.req.formData();

			const uploadedAvatar = formData.get("avatar");
			const rawPayload = formData.get("payload_json");

			let avatar: Blob | null = null;

			if (typeof rawPayload !== "string") {
				throw new HttpError(STATUS_CODE.BadRequest, "Invalid Data");
			}

			const payload = EditUserSchema.parse(JSON.parse(rawPayload));

			if (uploadedAvatar && (uploadedAvatar instanceof Blob)) {
				avatar = uploadedAvatar;
			}

			const updatedUser = await editUser(user.id, payload, avatar);
			return Response.json(updatedUser);
		}
	},
});

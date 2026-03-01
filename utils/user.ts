import * as v from "@badrap/valita";
import { hash } from "@bronti/bcrypt";
import { BaseData, kv, snowflake } from "./core.ts";
import { HttpError } from "fresh";
import { STATUS_CODE } from "@std/http/status";
import { encodeBase64 } from "@std/encoding/base64";
import { imagekit, projectFolder } from "./imagekit.ts";
import { randomBytes } from "node:crypto";

const DEFAULT_USER_DATA: Pick<User, "avatar_url"> = {
	avatar_url: null,
};

const CreateUserSchema = v.object({
	password: v.string(),
	username: v.string(),
});

export async function createUser(data: v.Infer<typeof CreateUserSchema>) {
	const { password, username } = CreateUserSchema.parse(data);
	const newUser: User = {
		id: snowflake(),
		new: true,
		username,
		avatar_url: null,
	};

	const usernameKey = ["users", "usernames", username];
	const commit = await kv.atomic().check({
		key: usernameKey,
		versionstamp: null,
	}).set(["users", "ids", newUser.id], newUser).set(usernameKey, newUser.id)
		.set(["passwords", newUser.id], hash(password))
		.commit();

	if (commit.ok) {
		return newUser;
	} else {
		throw new Error("Failed to create user");
	}
}

const AvatarSchema = v.lazy<Blob>(() =>
	v.unknown().assert((obj) => obj instanceof Blob)
)
	.nullable();
export const EditUserSchema = v.object({
	username: v.string().optional(),
	removeAvatar: v.boolean().optional(),
});
export type AvatarData = v.Infer<typeof AvatarSchema>;
export type EditUserData = v.Infer<typeof EditUserSchema>;

export async function editUser(
	id: string,
	data: EditUserData,
	avatar?: AvatarData,
) {
	const oldData = await fetchUser(id);

	if (!oldData) {
		throw new HttpError(STATUS_CODE.NotFound, "Unknown User");
	} else {
		const { username, removeAvatar } = EditUserSchema.parse(data);
		const updatedUser: User = {
			...DEFAULT_USER_DATA,
			...oldData,
			new: false,
		};

		const atomic = kv.atomic();

		if (username && username !== oldData.username) {
			const newUsernameKey = ["users", "usernames", username];
			atomic.check({ key: newUsernameKey, versionstamp: null }).set(
				newUsernameKey,
				id,
			).delete(["users", "usernames", oldData.username]);
		}

		if (removeAvatar) {
			const oldAvatar = await fetchAvatarId(oldData.id);

			if (oldAvatar) {
				try {
					await imagekit.deleteFile(oldAvatar);
					atomic.delete(["avatars", oldData.id]);
				} catch (_err) {
					console.error("Avatar not found, ID:", oldAvatar);
				}
			}

			updatedUser.avatar_url = null;
		} else {
			if (avatar) {
				const avatarData = encodeBase64(await avatar.bytes());
				const newAvatar = await imagekit.upload({
					file: avatarData,
					fileName: randomBytes(16).toString("hex"),
					folder: projectFolder + `/avatars/users/${oldData.id}`,
					transformation: {
						pre: "ar-1-1,w-720",
					},
				});

				updatedUser.avatar_url = newAvatar.url;
				atomic.set(["avatars", oldData.id], newAvatar.fileId);

				const oldAvatar = await fetchAvatarId(oldData.id);

				if (oldAvatar) {
					try {
						atomic.delete(["avatars", oldData.id]);
						await imagekit.deleteFile(oldAvatar);
					} catch (_err) {
						console.error("Avatar not found, ID:", oldAvatar);
					}
				}
			}
		}

		atomic.set(["users", "ids", id], updatedUser);

		const commit = await atomic.commit();

		if (commit.ok) {
			return updatedUser;
		} else {
			throw new Error("Failed to update user");
		}
	}
}

export async function fetchAvatarId(userId: string) {
	const avatarId = await kv.get<string>(["avatars", userId]);
	return avatarId.value;
}

export async function fetchHashedPassword(userId: string) {
	const hashedPassword = await kv.get<string>(["passwords", userId]);
	return hashedPassword.value;
}

export async function fetchUser(id: string) {
	const user = await kv.get<User>(["users", "ids", id]);
	return user.value;
}

export async function fetchUsers(ids: string[]) {
	const fetchedUsers = await kv.getMany<User[]>(
		ids.values().toArray().map((userId) => ["users", "ids", userId]),
	);
	return fetchedUsers.filter((user) => user.value !== null).map((user) =>
		user.value
	);
}

export async function fetchUserByUsername(username: string) {
	const userId = await kv.get<string>(["users", "usernames", username]);
	return userId.value ? await fetchUser(userId.value) : null;
}

export interface User extends BaseData {
	id: string;
	username: string;
	avatar_url: string | null;
}

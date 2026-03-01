import { useEffect, useState } from "preact/hooks";
import { EditUserData, User } from "../../../utils/user.ts";

export function ChangeProfile({ user }: { user: User }) {
	const [currentUser, setCurrentUser] = useState(user);
	const [avatar, setAvatar] = useState<File | null>(null);
	const [avatarPreview, setAvatarPreview] = useState(user.avatar_url);
	const [removeAvatar, setRemoveAvatar] = useState(false);
	const [username, setUsername] = useState(user.username);
	const [updating, setUpdating] = useState(false);

	const unsavedChnages = username !== currentUser.username ||
		(!currentUser.avatar_url && avatarPreview) ||
		(currentUser.avatar_url && !avatarPreview) ||
		((currentUser.avatar_url && avatarPreview) &&
			(currentUser.avatar_url !== avatarPreview));

	useEffect(() => {
		if (avatarPreview) {
			URL.revokeObjectURL(avatarPreview);
		}

		if (avatar) {
			setAvatarPreview(URL.createObjectURL(avatar));
		}
	}, [avatar]);

	async function editUser() {
		if (!updating) {
			setUpdating(true);

			const formData = new FormData();

			formData.set(
				"payload_json",
				JSON.stringify(
					{ username, removeAvatar } satisfies EditUserData,
				),
			);

			if (avatar) {
				formData.set("avatar", avatar);
			}

			const response = await fetch(`/api/users/me`, {
				body: formData,
				method: "PATCH",
			});

			if (response.ok) {
				const updatedUser: User = await response.json();
				setCurrentUser(updatedUser);
				setAvatar(null);
				setAvatarPreview(updatedUser.avatar_url);
				setUsername(updatedUser.username);
				setRemoveAvatar(false);
			}

			setUpdating(false);
		}
	}

	return (
		<div class="flex flex-col gap-4">
			<div class="flex flex-col">
				<p class="font-bold text-white text-lg">
					Customize Your Profile
				</p>
				<p class="font-bold text-[#9D9D9D] text-sm">
					This will be visible to other students on classrooms you
					join
				</p>
			</div>
			<div class="flex flex-col md:flex-row items-center gap-2">
				<img
					class="size-24 md:size-20 object-cover rounded-full"
					src={avatarPreview ?? "/avatar.png"}
				/>
				<input
					class="hidden"
					id="avatar"
					type="file"
					accept="image/png, image/jpeg"
					onChange={(input) => {
						const file = input.currentTarget.files?.item(0);

						if (file) {
							setAvatar(file);
							setRemoveAvatar(false);
						}
					}}
				/>
				<div class="flex gap-2 font-medium text-xs md:text-sm">
					<label
						class="px-4 py-2 bg-[#3A0C3C] text-[#B32FFF] rounded-full"
						for="avatar"
					>
						Change Avatar
					</label>
					{avatarPreview && (
						<button
							class="px-4 py-2 bg-[#3C0C0C] text-[#FF2525] rounded-full"
							type="button"
							onClick={() => {
								setAvatar(null);
								setAvatarPreview(null);
								setRemoveAvatar(true);
							}}
						>
							Remove Avatar
						</button>
					)}
				</div>
			</div>
			<div class="flex flex-col md:flex-row">
				<div class="flex items-center gap-2 pl-2.5 py-2 bg-[#0B0A0B] text-[#B8B8B8] border border-[#323232] rounded-xl">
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
						class="lucide lucide-at-sign-icon lucide-at-sign"
					>
						<circle cx="12" cy="12" r="4" />
						<path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
					</svg>
					<input
						class="grow md:grow-0 outline-none placeholder:text-[#323232]"
						type="text"
						placeholder="username"
						value={username}
						onInput={(input) =>
							setUsername(input.currentTarget.value)}
					/>
				</div>
			</div>
			<div class="flex justify-center md:justify-start">
				<button
					class="px-6 py-2 bg-[#FFE867] font-semibold text-[#1F1906] text-sm rounded-full disabled:opacity-50"
					type="button"
					disabled={!unsavedChnages || updating}
					onClick={() => editUser()}
				>
					{!updating ? "Update" : "Updating"}
				</button>
			</div>
		</div>
	);
}

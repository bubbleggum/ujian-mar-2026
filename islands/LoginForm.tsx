import { useState } from "preact/hooks";

interface Props {
	initialUsername: string | null;
	label: string;
}

export function LoginForm({ label, initialUsername }: Props) {
	const [username, setUsername] = useState(initialUsername ?? "");
	const [password, setPassword] = useState("");

	const disabled = username.length < 1 || password.length < 1;

	return (
		<form
			class="flex flex-col w-full max-w-64 gap-2 font-[Outfit]"
			method="POST"
		>
			<div class="flex flex-col w-full gap-1">
				<p class="text-[#9D9D9D] text-sm font-medium">Username</p>
				<input
					class="bg-[#0B0A0B] border border-[#1E1E1E] focus:border-[#9D9D9D] text-white placeholder:text-[#323232] text-sm px-3 py-1 rounded-xl outline-none transition-all ease-in-out duration-300"
					placeholder="username10"
					name="username"
					type="text"
					value={username}
					onInput={(input) => setUsername(input.currentTarget.value)}
				/>
			</div>
			<div class="flex flex-col w-full gap-1">
				<p class="text-[#9D9D9D] text-sm font-medium">Password</p>
				<input
					class="bg-[#0B0A0B] border border-[#1E1E1E] focus:border-[#9D9D9D] text-white placeholder:text-[#323232] text-sm px-3 py-1 rounded-xl outline-none transition-all ease-in-out duration-300"
					placeholder="Admin#1234"
					name="password"
					type="password"
					value={password}
					onInput={(input) => setPassword(input.currentTarget.value)}
				/>
			</div>
			<button
				class="flex justify-center items-center bg-[#FFE867] w-full py-1 mt-3 rounded-xl disabled:opacity-25 transition-all ease-in-out duration-300"
				type="submit"
				disabled={disabled}
			>
				<p class="text-[#1F1906] text-sm font-bold">{label}</p>
			</button>
		</form>
	);
}

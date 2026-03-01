import { useState } from "preact/hooks";

export function NewClassroom() {
	const [classroomName, setClassroomName] = useState("");
	const [inviteCode, setInviteCode] = useState("");

	return (
		<div class="flex flex-col md:flex-row justify-center items-center gap-5">
			<form
				action="/api/classrooms"
				method="POST"
				class="flex flex-col justify-center items-center group px-12 py-6 w-full bg-linear-to-b from-[#0B0A0A] to-[#0B0A0A] hover:to-[#100610] border border-[#323232] hover:border-[#9D9D9D] rounded-3xl transition-all ease-in-out duration-300"
			>
				<p class="font-[Poppins] font-semibold text-white">
					Create a new one
				</p>
				<p class="font-[Outfit] font-semibold text-sm text-[#9D9D9D] mt-3">
					Pick a cool name for your classroom
				</p>
				<input
					class="bg-[#0B0A0B] w-full mt-1 border border-[#1E1E1E] focus:border-[#9D9D9D] font-[Outfit] text-white placeholder:text-[#323232] px-4 py-2 rounded-2xl outline-none transition-all ease-in-out duration-300"
					type="text"
					name="classroom_name"
					placeholder="My New Classroom"
					onInput={(input) =>
						setClassroomName(input.currentTarget.value)}
					value={classroomName}
				/>
				<button
					class="flex justify-center items-center bg-[#CDA948] w-full h-0 group-hover:h-8 mt-0 group-hover:mt-3 rounded-xl opacity-0 group-hover:opacity-100 group-hover:disabled:opacity-25 transition-all ease-in-out duration-300"
					type="submit"
					disabled={classroomName.length < 3}
				>
					<p class="font-[Outfit] font-bold text-[#1F1906] text-[0px] group-hover:text-sm transition-all ease-in-out duration-300">
						Create
					</p>
				</button>
			</form>
			<p class="font-[Outfit] font-bold text-[#9D9D9D]">OR</p>
			<form
				action="/api/join"
				method="POST"
				class="flex flex-col justify-center items-center group px-12 py-6 w-full bg-linear-to-b from-[#0B0A0A] to-[#0B0A0A] hover:to-[#100610] border border-[#323232] hover:border-[#9D9D9D] rounded-3xl transition-all ease-in-out duration-300"
			>
				<p class="font-[Poppins] font-semibold text-white">
					Join existing one
				</p>
				<p class="font-[Outfit] font-semibold text-sm text-[#9D9D9D] mt-3">
					Paste invite code of the classroom
				</p>
				<input
					class="bg-[#0B0A0B] w-full mt-1 border border-[#1E1E1E] focus:border-[#9D9D9D] font-mono text-white text-center placeholder:text-[#323232] px-4 py-2 rounded-2xl outline-none transition-all ease-in-out duration-300"
					type="text"
					name="code"
					placeholder="xxxx-xx-xxxx"
					onInput={(input) =>
						setInviteCode(input.currentTarget.value)}
					value={inviteCode}
				/>
				<button
					class="flex justify-center items-center bg-[#CDA948] w-full h-0 group-hover:h-8 mt-0 group-hover:mt-3 rounded-xl opacity-0 group-hover:opacity-100 group-hover:disabled:opacity-25 transition-all ease-in-out duration-300"
					type="submit"
					disabled={inviteCode.length < 1}
				>
					<p class="font-[Outfit] font-bold text-[#1F1906] text-[0px] group-hover:text-sm transition-all ease-in-out duration-300">
						Join
					</p>
				</button>
			</form>
		</div>
	);
}

import { createDefine } from "fresh";
import { User } from "./user.ts";
import { DiscordSnowflake } from "@sapphire/snowflake";
import { Classroom, Member } from "./classroom.ts";
import { Exam } from "./exam.ts";

export interface State {
	classroom?: Classroom & { member: Member };
	exam?: Exam;
	user?: User;
}

export const define = createDefine<State>();
export const kv = await Deno.openKv();

export function snowflake() {
	return DiscordSnowflake.generate().toString();
}

export interface BaseData {
	new: boolean;
}

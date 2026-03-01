import * as v from "@badrap/valita";
import { BaseData, kv, snowflake } from "./core.ts";
import { fetchUser, User } from "./user.ts";
import { nanoid } from "@sitnik/nanoid";

export const CreateBanSchema = v.object({
	classroomId: v.string(),
	memberId: v.string(),
	reason: v.string(),
});

export interface MemberBan extends v.Infer<typeof CreateBanSchema> {
	bannedAt: string;
}

export async function createBan(data: v.Infer<typeof CreateBanSchema>) {
	const newBan: MemberBan = {
		...CreateBanSchema.parse(data),
		bannedAt: new Date().toISOString(),
	};

	const banKey = ["bans", newBan.classroomId, newBan.memberId];
	const commit = await kv.atomic().check({ key: banKey, versionstamp: null })
		.set(banKey, newBan).delete([
			"members",
			newBan.classroomId,
			"ids",
			newBan.memberId,
		]).set(
			["membershipStatus", newBan.memberId, newBan.classroomId],
			{
				classroomId: newBan.classroomId,
				status: MembershipStatus.Banned,
			} satisfies Membership,
		).commit();

	if (commit.ok) {
		return newBan;
	} else {
		throw new Error("Failed to ban this member");
	}
}

const CreateClassroomSchema = v.object({
	name: v.string(),
	homeroomId: v.string(),
});

export async function createClassroom(
	data: v.Infer<typeof CreateClassroomSchema>,
) {
	const newClassroom: Classroom = {
		id: snowflake(),
		new: true,
		...CreateClassroomSchema.parse(data),
	};

	const commit = await kv.atomic().set(
		["classrooms", "ids", newClassroom.id],
		newClassroom,
	).commit();

	if (commit.ok) {
		await createMember(newClassroom.id, newClassroom.homeroomId, {
			nickname: null,
			role: "homeroom",
			userId: newClassroom.homeroomId,
		});
		return newClassroom;
	} else {
		throw new Error("Failed to create classroom");
	}
}
const MemberRoleSchema = v.union(
	v.literal("homeroom"),
	v.literal("teacher"),
	v.literal("student"),
);
export type MemberRole = v.Infer<typeof MemberRoleSchema>;

const CreateMemberSchema = v.object({
	nickname: v.string().nullable(),
	role: MemberRoleSchema,
	userId: v.string(),
});

export async function createInvite(classroomId: string) {
	const code = nanoid(16);

	const inviteKey = ["invites", "codes", code];
	const atomic = kv.atomic().check({
		key: inviteKey,
		versionstamp: null,
	}).set(inviteKey, classroomId).set(
		["invites", "classrooms", classroomId],
		code,
	);

	const currentInvite = await fetchInviteClassroom(classroomId);

	if (currentInvite) {
		atomic.delete(["invites", "codes", currentInvite]);
	}

	const commit = await atomic.commit();

	if (commit.ok) {
		return code;
	} else {
		throw new Error("Failed to create invite");
	}
}

export async function createMember(
	classroomId: string,
	memberId: string,
	data: v.Infer<typeof CreateMemberSchema>,
) {
	const newMember: Member = {
		joinedAt: new Date().toISOString(),
		new: true,
		...CreateMemberSchema.parse(data),
	};

	const commit = await kv.atomic().set(
		["members", classroomId, "ids", memberId],
		newMember,
	).set(
		["membershipStatus", memberId, classroomId],
		{
			classroomId,
			status: MembershipStatus.Joined,
		} satisfies Membership,
	)
		.commit();

	if (commit.ok) {
		return newMember;
	} else {
		throw new Error("Failed to create member");
	}
}

const EditMemberSchema = v.object({
	nickname: v.string().nullable().optional(),
	role: MemberRoleSchema.optional(),
});
export type EditMemberData = v.Infer<typeof EditMemberSchema>;

export async function editMember(
	classroomId: string,
	memberId: string,
	data: EditMemberData,
) {
	const member = await fetchMember(classroomId, memberId);

	if (!member) {
		throw new Error("Unknown Member");
	} else {
		const updatedMember: Member = {
			...member,
			...EditMemberSchema.parse(data),
			new: false,
		};

		const commit = await kv.atomic().set([
			"members",
			classroomId,
			"ids",
			memberId,
		], updatedMember).commit();

		if (!commit.ok) {
			throw new Error("Failed to update member");
		} else {
			return updatedMember;
		}
	}
}

export async function fetchClassroom(id: string) {
	const classroom = await kv.get<Classroom>(["classrooms", "ids", id]);
	return classroom.value;
}

export async function fetchInviteClassroom(classroomId: string) {
	const inviteCode = await kv.get<string>([
		"invites",
		"classrooms",
		classroomId,
	]);
	return inviteCode.value;
}

export async function fetchBan(classroomId: string, memberId: string) {
	const ban = await kv.get<MemberBan>(["bans", classroomId, memberId]);
	return ban.value;
}

export async function fetchInviteCode(code: string) {
	const classroomId = await kv.get<string>(["invites", "codes", code]);
	return classroomId.value;
}

export async function fetchJoinedClassrooms(userId: string) {
	const memberships = await Array.fromAsync(
		kv.list<Membership>({ prefix: ["membershipStatus", userId] }),
	);
	const joinedClassrooms = memberships.filter((membership) =>
		membership.value.status === MembershipStatus.Joined
	).map((membership) => membership.value.classroomId);

	const classrooms = await Promise.all(
		joinedClassrooms.map((classroomId) => fetchClassroom(classroomId)),
	);
	const availableClassrooms = classrooms.filter((classroom) =>
		classroom !== null
	);
	const homeroomIds = new Set(
		availableClassrooms.map((classroom) => classroom.homeroomId),
	);
	const fetchedHomerooms = await Promise.all(
		homeroomIds.values().map((homeroomId) => fetchUser(homeroomId)),
	);

	return availableClassrooms.map((classroom) => ({
		...classroom,
		homeroom:
			fetchedHomerooms.find((homeroom) =>
				homeroom?.id === classroom.homeroomId
			) ?? null,
	}));
}

export async function fetchMember(classroomId: string, memberId: string) {
	const member = await kv.get<Member>([
		"members",
		classroomId,
		"ids",
		memberId,
	]);
	return member.value;
}

export async function fetchMembers(classroomId: string) {
	const fetchedMembers = await Array.fromAsync(
		kv.list<Member>({ prefix: ["members", classroomId, "ids"] }),
	);

	const users = await Promise.all(
		fetchedMembers.map((member) => fetchUser(member.value.userId)),
	);
	const availableUsers = users.filter((user) => user !== null);

	const mappedMembers = fetchedMembers.map((member) => ({
		...member.value,
		user: availableUsers.find((user) => user?.id === member.value.userId) ??
			null,
	}));
	return mappedMembers.filter(memberHasUser);
}

export async function removeBan(classroomId: string, memberId: string) {
	const ban = await fetchBan(classroomId, memberId);

	if (!ban) {
		throw new Error("This user isn't banned");
	} else {
		const commit = await kv.atomic().delete(["bans", classroomId, memberId])
			.commit();

		if (!commit.ok) {
			throw new Error("Failed to unban this member");
		}
	}
}

export async function removeMember(classroomId: string, memberId: string) {
	const commit = await kv.atomic().delete([
		"members",
		classroomId,
		"ids",
		memberId,
	]).delete(["membershipStatus", memberId, classroomId]).commit();

	if (!commit.ok) {
		throw new Error("Failed to remove member");
	}
}

export function memberHasUser(
	member: Member & { user: User | null },
): member is Member & { user: User } {
	return member.user !== null;
}

export interface Classroom extends BaseData {
	homeroomId: string;
	id: string;
	name: string;
}
export interface ClassroomWithHomeroom extends Classroom {
	homeroom: User | null;
}

export type Member = v.Infer<typeof CreateMemberSchema> & BaseData & {
	joinedAt: string;
};

export enum MembershipStatus {
	Joined,
	Banned,
}

export interface Membership {
	classroomId: string;
	status: MembershipStatus;
}

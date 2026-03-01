import * as v from "@badrap/valita";
import { BaseData, kv, snowflake } from "./core.ts";
import { fetchUsers, User } from "./user.ts";
import { shuffle } from "@std/random/shuffle";

const ExamQuestionSchema = v.array(v.object({
	question: v.string(),
	choices: v.array(v.string()),
}));
export type ExamQuestionData = v.Infer<typeof ExamQuestionSchema>;

const CreateArchiveSchema = v.object({
	name: v.string(),
	questions: ExamQuestionSchema,
});
export type CreateArchiveData = v.Infer<typeof CreateArchiveSchema>;

const CreateExamSubmissionSchema = v.array(v.number().nullable());
export type CreateExamSubmissionData = v.Infer<
	typeof CreateExamSubmissionSchema
>;

export async function createArchive(
	classroomId: string,
	authorId: string,
	data: CreateArchiveData,
) {
	const id = snowflake();
	const { name, questions } = CreateArchiveSchema.parse(data);
	const newArchive: ExamArchive = {
		classroomId,
		authorId,
		id,
		new: true,
		lastEditedAt: new Date().toISOString(),
		name,
		questionsAmount: questions.length,
	};

	const commit = await kv.atomic()
		.set(["archives", "data", classroomId, authorId, id], newArchive)
		.set(["archives", "questions", classroomId, id], questions)
		.commit();

	if (commit.ok) {
		return newArchive;
	} else {
		throw new Error("Failed to create archive");
	}
}

export async function createExamSubmission(
	classroomId: string,
	examId: string,
	userId: string,
	data: CreateExamSubmissionData,
) {
	const submission = await fetchExamSubmission(classroomId, examId, userId);

	if (submission) {
		return submission;
	} else {
		const exam = await fetchExam(classroomId, examId);

		if (!exam) {
			throw new Error("Unknown Exam");
		} else {
			const shuffled = await fetchShuffledQuestions(
				classroomId,
				examId,
				userId,
			);

			if (!shuffled) {
				throw new Error("Can't shuffled data");
			} else {
				const questions = await fetchExamQuestions(classroomId, examId);

				if (!questions) {
					throw new Error("Can't find questions");
				} else {
					const payload = CreateExamSubmissionSchema.parse(data);
					const choices = questions.map((_, questionId) => {
						const shuffledQuestion = shuffled.find((question) =>
							question.id === questionId
						)!;
						const selected = payload.at(
							shuffled.indexOf(shuffledQuestion),
						) ?? null;
						return selected !== null
							? shuffledQuestion.choices.at(selected) ?? null
							: null;
					});

					const submittedAt = new Date().toISOString();
					const newSubmission: ExamSubmission = {
						classroomId,
						examId,
						userId,
						points: (100 / questions.length) *
							choices.filter((choice) => choice === 0).length,
						choices,
						submittedAt,
					};

					const commit = await kv.atomic().set([
						"exams",
						"submissions",
						"classrooms",
						classroomId,
						examId,
						userId,
					], newSubmission)
						.set(
							["exams", "submissions", "users", userId, examId],
							submittedAt,
						).commit();

					if (commit.ok) {
						return newSubmission;
					} else {
						throw new Error("Failed to create submission");
					}
				}
			}
		}
	}
}

export async function createShuffledQuestions(
	classroomId: string,
	examId: string,
	userId: string,
) {
	const questions = await fetchExamQuestions(classroomId, examId);
	const shuffled = await fetchShuffledQuestions(classroomId, examId, userId);

	if (shuffled) {
		return shuffled.map((question) => ({
			question: questions!.at(question.id)!.question,
			choices: question.choices.map((choiceId) =>
				questions!.at(question.id)!.choices.at(choiceId)!
			),
		}));
	} else {
		if (!questions) {
			throw new Error("Failed to fetch questions");
		} else {
			const newShuffled: ShuffledData[] = shuffle(
				questions.map((question, id) => ({
					id,
					choices: shuffle(
						question.choices.map((_choice, choiceId) => choiceId),
					),
				})),
			);
			const commit = await kv.atomic().set([
				"exams",
				"shuffled",
				classroomId,
				examId,
				userId,
			], newShuffled).commit();

			if (commit.ok) {
				return newShuffled.map((question) => ({
					question: questions!.at(question.id)!.question,
					choices: question.choices.map((choiceId) =>
						questions!.at(question.id)!.choices.at(choiceId)!
					),
				}));
			} else {
				throw new Error("Failed to shuffle questions");
			}
		}
	}
}

export async function fetchArchive(
	classroomId: string,
	authorId: string,
	archiveId: string,
) {
	const archive = await kv.get<ExamArchive>([
		"archives",
		"data",
		classroomId,
		authorId,
		archiveId,
	]);
	return archive.value;
}

export async function fetchArchiveQuestions(
	classroomId: string,
	archiveId: string,
) {
	const questions = await kv.get<ExamQuestionData>([
		"archives",
		"questions",
		classroomId,
		archiveId,
	]);
	return questions.value;
}

export async function fetchArchives(classroomId: string, authorId: string) {
	const archives = await Array.fromAsync(
		kv.list<ExamArchive>({
			prefix: ["archives", "data", classroomId, authorId],
		}),
	);
	return archives.map((archive) => archive.value);
}

export async function fetchExam(classroomId: string, id: string) {
	const exam = await kv.get<Exam>(["exams", "data", classroomId, id]);
	return exam.value;
}

export async function fetchExams(classroomId: string) {
	const exams = await Array.fromAsync(
		kv.list<Exam>({
			prefix: ["exams", "data", classroomId],
		}, { reverse: true }),
	);

	const userIds = new Set(exams.map((exam) => exam.value.authorId));
	const fetchedUsers = await fetchUsers(userIds.values().toArray());
	return exams.map((exam) => ({
		...exam.value,
		author: fetchedUsers.find((user) => user.id === exam.value.authorId) ??
			null,
	}));
}

export async function fetchExamSubmission(
	classroomId: string,
	examId: string,
	userId: string,
) {
	const submission = await kv.get<ExamSubmission>([
		"exams",
		"submissions",
		"classrooms",
		classroomId,
		examId,
		userId,
	]);
	return submission.value;
}

export async function fetchExamSubmissions(
	classroomId: string,
	examId: string,
): Promise<ExamSubmissionWithUser[]> {
	const submissions = await Array.fromAsync(
		kv.list<ExamSubmission>({
			prefix: ["exams", "submissions", "classrooms", classroomId, examId],
		}),
	);
	const fetchedUsers = await fetchUsers(
		submissions.map((submission) => submission.value.userId),
	);
	return submissions.map((submission) => ({
		...submission.value,
		user:
			fetchedUsers.find((user) => user.id === submission.value.userId) ??
				null,
	}));
}

export async function fetchShuffledQuestions(
	classroomId: string,
	examId: string,
	userId: string,
) {
	const shuffled = await kv.get<ShuffledData[]>([
		"exams",
		"shuffled",
		classroomId,
		examId,
		userId,
	]);
	return shuffled.value;
}

export async function fetchExamQuestions(classroomId: string, id: string) {
	const questions = await kv.get<ExamQuestionData>([
		"exams",
		"questions",
		classroomId,
		id,
	]);
	return questions.value;
}

export async function fetchSubmittedExams(userId: string) {
	const submissionIds = await Array.fromAsync(
		kv.list<string>({ prefix: ["exams", "submissions", "users", userId] }),
	);
	return submissionIds.map((submission) => ({
		id: submission.key.at(-1) as string,
		submittedAt: submission.value,
	}));
}

export async function editArchive(
	classroomId: string,
	authorId: string,
	archiveId: string,
	questions: v.Infer<typeof ExamQuestionSchema>,
) {
	const archive = await fetchArchive(classroomId, authorId, archiveId);

	if (!archive) {
		throw new Error("Unknown Archive");
	} else {
		const newQuestions = ExamQuestionSchema.parse(questions);
		const updatedArchive: ExamArchive = {
			...archive,
			new: false,
			lastEditedAt: new Date().toISOString(),
			questionsAmount: newQuestions.length,
		};

		const commit = await kv.atomic().set([
			"archives",
			"questions",
			classroomId,
			archiveId,
		], questions).set([
			"archives",
			"data",
			classroomId,
			authorId,
			archiveId,
		], updatedArchive).commit();

		if (!commit.ok) {
			throw new Error("Failed to update archive");
		} else {
			return { ...updatedArchive, questions };
		}
	}
}

const PublishExamSchema = v.object({
	classroomId: v.string(),
	authorId: v.string(),
	archiveId: v.string(),
	duration: v.number().nullable(),
	name: v.string(),
});

export async function publishExam(data: v.Infer<typeof PublishExamSchema>) {
	const payload = PublishExamSchema.parse(data);

	const archive = await fetchArchive(
		payload.classroomId,
		payload.authorId,
		payload.archiveId,
	);
	const questions = await fetchArchiveQuestions(
		payload.classroomId,
		payload.archiveId,
	);

	if (!archive || !questions) {
		throw new Error("Unknown Archive");
	} else {
		const newExam: Exam = {
			...payload,
			id: snowflake(),
			new: true,
			endedAt: payload.duration
				? new Date(Math.floor(Date.now()) + (payload.duration * 60_000))
					.toISOString()
				: undefined,
			questionsAmount: questions.length,
		};

		const commit = await kv.atomic()
			.set([
				"exams",
				"data",
				newExam.classroomId,
				newExam.id,
			], newExam)
			.set(
				["exams", "questions", newExam.classroomId, newExam.id],
				questions,
			)
			.commit();

		if (commit.ok) {
			return newExam;
		} else {
			throw new Error("Failed to create exam");
		}
	}
}

export interface Exam extends Omit<ExamArchive, "lastEditedAt"> {
	endedAt?: string;
}

export interface ExamArchive extends BaseData {
	classroomId: string;
	id: string;
	name: string;
	lastEditedAt: string;
	questionsAmount: number;
	authorId: string;
}

export interface ExamSubmission {
	classroomId: string;
	examId: string;
	userId: string;
	choices: (number | null)[];
	points: number;
	submittedAt: string;
}

export interface ExamSubmissionWithUser extends ExamSubmission {
	user: User | null;
}

export interface ShuffledData {
	id: number;
	choices: number[];
}

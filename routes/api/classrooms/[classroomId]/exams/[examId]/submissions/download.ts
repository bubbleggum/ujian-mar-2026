import { HttpError } from "fresh";
import { define } from "../../../../../../../utils/core.ts";
import { fetchExamSubmissions } from "../../../../../../../utils/exam.ts";
import { stringify } from "@std/csv/stringify";
import { toSnakeCase } from "@std/text/to-snake-case";
import { STATUS_CODE } from "@std/http/status";

export const handler = define.handlers({
	async GET(ctx) {
		const { id, member } = ctx.state.classroom!;
		const exam = ctx.state.exam!;

		if (exam.authorId === member.userId || member.role === "homeroom") {
			const submissions = await fetchExamSubmissions(id, exam.id);
			const sortedUsernames = submissions.map((submission) =>
				submission.user?.username ?? null
			).filter((username) => username !== null).toSorted();

			const data = stringify(
				sortedUsernames.map((username) =>
					submissions.find((submission) =>
						submission.user?.username === username
					)!
				).toSorted().map((submission, index) => [
					index + 1,
					submission.user?.username ?? "unknown-user",
					"@" + submission.userId,
					submission.choices.filter((choice) => choice === 0).length,
					submission.choices.filter((choice) =>
						choice !== 0 && choice !== null
					).length,
					submission.choices.filter((choice) => choice === null)
						.length,
					Math.round(submission.points),
				]),
				{
					columns: [
						{ prop: 0, header: "No." },
						{ prop: 1, header: "Username" },
						{ prop: 2, header: "User ID" },
						{ prop: 3, header: "Correct" },
						{ prop: 4, header: "Incorrect" },
						{ prop: 5, header: "Unanswered" },
						{ prop: 6, header: "Points" },
					],
				},
			);

			return new Response(data, {
				headers: {
					"Content-Disposition": `attachment; filename=${
						toSnakeCase(exam.name)
					}_submissions.csv`,
				},
			});
		} else {
			throw new HttpError(STATUS_CODE.Forbidden);
		}
	},
});

import { HttpError } from "fresh";
import { fetchUser, User } from "./user.ts";
import { STATUS_CODE } from "@std/http/status";
import { kv } from "./core.ts";

export async function subscribeEvents(userId: string) {
	const currentUser = await fetchUser(userId);

	if (!currentUser) {
		throw new HttpError(STATUS_CODE.BadRequest, "Invalid login");
	} else {
		return streamServerSent(async (streamer) => {
			let sequences = 0;
			const interval = setInterval(() =>
				streamer.postEvent({
					type: "ping",
					data: String(sequences++),
				}), 15_000);

			const streams = kv.watch<[User]>([["users", "ids", userId]]);
			for await (const entries of streams) {
				for (const entry of entries) {
					const key = entry.key.at(0);

					switch (key) {
						case "users": {
							const user: User | null = entry.value;

							if (user) {
								if (!user.new) {
									streamer.postEvent({
										type: "userUpdate",
										data: JSON.stringify(user),
									});
								}
							}
						}
					}
				}
			}

			return () => {
				clearInterval(interval);
				streams.cancel();
			};
		});
	}
}

export interface ServerStreamEvent {
	type: string;
	data: string;
}

export interface EventStreamer {
	postEvent(event: ServerStreamEvent): void;
}

type CloseFn = () => void;

export type StreamFn = (streamer: EventStreamer) => CloseFn | Promise<CloseFn>;

export function streamServerSent(fn: StreamFn): Response {
	const encoder = new TextEncoder();
	let closeFn: CloseFn;

	const body = new ReadableStream({
		async start(cont) {
			function postEvent(event: ServerStreamEvent) {
				cont.enqueue(
					encoder.encode(
						`event: ${event.type}\ndata: ${event.data}\n\n`,
					),
				);
			}
			closeFn = await fn({ postEvent });
		},
		cancel() {
			if (closeFn) {
				closeFn();
			}
		},
	});

	return new Response(body, {
		headers: {
			"content-type": "text/event-stream",
		},
	});
}

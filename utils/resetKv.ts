import { kv } from "./core.ts";

const atomic = kv.atomic();

for await (const { key } of kv.list({ prefix: [] })) {
	atomic.delete(key);
}

await atomic.commit();

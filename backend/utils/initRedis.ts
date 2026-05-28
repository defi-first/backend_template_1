import { createClient, type RedisClientType } from "redis";
import { safeJsonParse } from "./tools";

let client: RedisClientType | null = null;

export async function initializeRedisClient() {
	if (!client) {
		client = createClient();
		client.on("error", (error) => {
			console.error(error);
		});
		client.on("connect", () => {
			console.log("client connected");
		});
		await client.connect();
	}
	return client;
}

// ttl 时间是秒
export const setKey = async (key: string, value: any, ttl?: number) => {
	if (!client) await initializeRedisClient();

	value = JSON.stringify(value);

	await client!.set(key, value);

	if (ttl) {
		await client!.expire(key, ttl);
	}
};

export const getKey = async (key: string) => {
	if (!client) await initializeRedisClient();

	const value = await client!.get(key);

	return safeJsonParse(value);
};

export const delKey = async (key: any) => {
	if (!client) await initializeRedisClient();
	await client!.del(key);
};

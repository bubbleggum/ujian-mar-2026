import { setCookie } from "@std/http/cookie";
import { decode, encode } from "@gz/jwt";
import { envOrThrow } from "@dudasaus/env-or-throw";
import { STATUS_CODE } from "@std/http/status";
import { HttpError } from "fresh";

export async function createSession(userId: string) {
	const accessToken = await createToken(userId, "access_token");
	const refreshToken = await createToken(userId, "refresh_token");

	const headers = new Headers({ location: "/" });

	setCookie(headers, {
		name: "access_token",
		value: accessToken.token,
		expires: accessToken.expire * 1_000,
		httpOnly: true,
		path: "/",
	});
	setCookie(headers, {
		name: "refresh_token",
		value: refreshToken.token,
		expires: refreshToken.expire * 1_000,
		httpOnly: true,
		path: "/auth/refresh_token",
	});

	return new Response(null, {
		headers,
		status: STATUS_CODE.Found,
	});
}

export async function createToken(userId: string, type: TokenType) {
	const secret = envOrThrow("JWT_SECRET");
	const token: Token = {
		exp: Math.floor(Date.now() / 1_000) +
			(type === "access_token" ? 60 * 60 : 24 * 60 * 60),
		type,
		userId,
	};

	return {
		expire: token.exp,
		token: await encode(token, secret),
	};
}

export async function parseToken(token: string) {
	const secret = envOrThrow("JWT_SECRET");
	return await decode<Token>(token, secret);
}

export async function validateLogin(req: Request) {
	const formData = await req.formData();

	const username = formData.get("username");
	const password = formData.get("password");

	if (typeof username !== "string" || typeof password !== "string") {
		throw new HttpError(STATUS_CODE.BadRequest, "Invalid login");
	} else {
		return { username, password };
	}
}

export type TokenType = "access_token" | "refresh_token";

export interface Token {
	exp: number;
	type: TokenType;
	userId: string;
}

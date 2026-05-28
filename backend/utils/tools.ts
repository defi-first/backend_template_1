import jwt from "jsonwebtoken";
import type { Request } from "express";

export const generateToken = (user: any) => {
	const payload = {
		user: {
			id: user.id,
			name: user.name,
			email: user.email,
			avatar: user.avatar,
		},
	};

	return jwt.sign(payload, process.env.JWT_SECRET as string, {
		expiresIn: "7day",
	});
};

export function safeJsonParse<T = any>(jsonString: any, defaultValue: T | null = null): T | null {
	try {
		return JSON.parse(jsonString);
	} catch {
		return defaultValue;
	}
}

export function getPagination(req: Request) {
	const currentPage = Math.abs(Number(req.query.currentPage || 1));
	const pageSize = Math.abs(Number(req.query.pageSize || 1));
	const offset = (currentPage - 1) * pageSize;

	return {
		currentPage,
		pageSize,
		offset,
	};
}

import type { NextFunction, Request, Response } from "express";
import { errorResponse } from "../utils/response.js";
import jwt from "jsonwebtoken";

export const userAuthToken = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { token } = req.headers;

		if (!token) {
			errorResponse({ res, status: 401, message: "当前接口需要认证才能访问" });
			return;
		}

		const decoded = jwt.verify(token.toString(), process.env.JWT_SECRET || "");

		const { user } = decoded as any;

		const { id } = user;

		if (!id) {
			errorResponse({ res, status: 404, message: "用户没有授权" });
			return;
		}

		// @ts-ignore
		req.user = user;

		next();
	} catch (error) {
		next(error);
	}
};

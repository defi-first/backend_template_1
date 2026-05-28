import type { NextFunction, Request, Response } from "express";
import type { ZodTypeAny } from "zod";

/**
 * 通用 Zod 校验中间件
 * @param schema Zod schema
 * @param source 校验来源 (body, query, params)
 */
export const validate =
	(schema: ZodTypeAny, source: "body" | "query" | "params" = "body") =>
	(req: Request, res: Response, next: NextFunction) => {
		const result = schema.safeParse(req[source]);

		if (!result.success) {
			// 将错误交给全局错误处理器
			return res.status(400).json({ success: false, errors: result.error.flatten() });
		}

		// 挂载到 req.validated，方便后续 handler 使用
		// @ts-ignore
		req.validated = result.data;
		next();
	};

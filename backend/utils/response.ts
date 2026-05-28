import type { Response } from "express";

// 定义响应类型
interface ApiResponse<T> {
	success: boolean;
	message: string;
	data?: T;
	code: string;
}

interface ISuccessResponse<T> {
	res: Response;
	data: T;
	code?: string;
	message: string;
}

interface IErrorResponse {
	res: Response;
	status: number;
	code?: string;
	message: string;
}

// 成功响应
export function successResponse<T>({
	res,
	data,
	code = "200",
	message = "Success",
}: ISuccessResponse<T>) {
	const response: ApiResponse<T> = {
		success: true,
		message,
		data,
		code,
	};
	return res.status(200).json(response);
}

// 错误响应
export function errorResponse({ res, status, code, message }: IErrorResponse) {
	const response = {
		success: false,
		message,
		code: status || code,
	};
	return res.status(status).json(response);
}

// 分页响应
export function paginatedResponse<T>(
	res: Response,
	data: T[],
	page: number,
	pageSize: number,
	total: number,
	code: string = "200",
	message: string = "Success",
) {
	return res.status(200).json({
		success: true,
		message,
		data,
		code,
		pagination: {
			page,
			pageSize,
			total,
		},
	});
}

// 无内容响应
export function noContentResponse(res: Response) {
	return res.status(204).send();
}

// 常用 HTTP 状态码常量
export const HttpStatus = {
	OK: 200,
	CREATED: 201,
	NO_CONTENT: 204,
	BAD_REQUEST: 400,
	UNAUTHORIZED: 401,
	FORBIDDEN: 403,
	NOT_FOUND: 404,
	INTERNAL_ERROR: 500,
} as const;

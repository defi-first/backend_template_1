import type { NextFunction, Request, Response } from "express";
import { errorResponse } from "../utils/response.js";
import { getKey } from "../utils/initRedis.js";

export const validateCaptcha = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { captchaKey, captchaText } = req.body;

		if (!captchaText) {
			errorResponse({ res, status: 400, message: "captchaText is required" });
		}

		// 	从Redis获取验证码的值
		const captcha = await getKey(captchaKey);

		if (!captcha) {
			errorResponse({ res, status: 400, message: "captchaText is expired" });
		}

		if (captcha!.toLowerCase() !== captchaText.toLowerCase()) {
			errorResponse({ res, status: 400, message: "captchaText is invalid" });
		}

		next();
	} catch (error) {
		next(error);
	}
};

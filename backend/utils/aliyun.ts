import multer from "multer";
import MAO from "multer-aliyun-oss";
import OSS from "ali-oss";

export const config = {
	region: process.env.ALIYUN_REGION,
	accessKeyId: process.env.ALIYUN_ACCESS_KEY_ID || "",
	accessKeySecret: process.env.ALIYUN_ACCESS_KEY_SECRET || "",
	bucket: process.env.ALIYUN_BUCKET,
};

export const client = new OSS(config);

const upload = multer({
	storage: MAO({
		config,
		destination: "uploads", // 自定义上传目录
	}),
	limits: { fileSize: 5 * 1024 * 1024 }, // 限制文件5M
	fileFilter(req: Express.Request, file: Express.Multer.File, callback: multer.FileFilterCallback) {
		const fileType = file.mimetype.split("/")[0];
		const isImage = fileType === "image";

		if (!isImage) {
			return callback(new Error("只允许上传图片"));
		}

		callback(null, true);
	},
});

export const singleFileUpload = upload.single("file");

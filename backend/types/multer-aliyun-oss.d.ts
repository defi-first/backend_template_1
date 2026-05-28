declare module "multer-aliyun-oss" {
	import { StorageEngine } from "multer";

	interface AliyunOSSConfig {
		region?: string;
		accessKeyId?: string;
		accessKeySecret?: string;
		bucket?: string;
		[key: string]: unknown;
	}

	interface MulterAliyunOSSOptions {
		config: AliyunOSSConfig;
		destination?: string;
		filename?: (
			req: Express.Request,
			file: Express.Multer.File,
			callback: (error: Error | null, filename: string) => void,
		) => void;
	}

	function multerAliyunOSS(options: MulterAliyunOSSOptions): StorageEngine;

	export default multerAliyunOSS;
}

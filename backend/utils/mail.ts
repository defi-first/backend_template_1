import nodemailer from "nodemailer";

const config = {
	host: process.env.MAILER_HOST,
	port: Number(process.env.MAILER_PORT),
	secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
	family: 4, // ✅ 强制使用 IPv4
	auth: {
		user: process.env.MAILER_USER,
		pass: process.env.MAILER_PASS,
	},
};

const transporter = nodemailer.createTransport(config);

export const sendMail = async (email: string, subject: string, html: string) => {
	await transporter.sendMail({
		from: process.env.MAILER_USER, // sender address
		to: email, // list of recipients
		subject, // subject line
		html,
	});
};

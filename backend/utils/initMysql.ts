import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const pool = mysql.createPool({
	host: process.env.MYSQL_HOST,
	user: process.env.MYSQL_USERNAME,
	password: process.env.MYSQL_PASSWORD,
	database: process.env.MYSQL_DATABASE,
	port: Number(process.env.MYSQL_PORT),
});
const connectToDatabase = async () => {
	try {
		await pool.getConnection();
	} catch (error) {
		console.error(error, "database connection failed");
		throw error;
	}
};

export { connectToDatabase, pool };

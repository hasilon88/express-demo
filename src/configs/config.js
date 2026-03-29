import dotenv from 'dotenv';

dotenv.config();

export const config = {
  PORT: process.env.PORT || 3000,
  DATABASE_FILE_PATH: process.env.ENV === "dev" ? ':memory:' : 'data/express-demo.db',
};
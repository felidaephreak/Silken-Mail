import { pgTable, serial, text, uuid } from 'drizzle-orm/pg-core';

export const userTable = pgTable('users', {
  // Primary key to identify all users
  userID: uuid('user_id').primaryKey(),
  sessionCookie: text('session_cookie'),
  email: text('email').notNull(),
  password: text('password').notNull()
});
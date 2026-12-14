import { pgTable, serial, text } from 'drizzle-orm/pg-core';

export const itemsTable = pgTable('users', {
  userID: serial('sessionCookie').primaryKey(),
  sessionCookie: text('sessionCookie').notNull(),
});
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  real,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export type Spec = { label: string; value: string };

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 80 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  icon: varchar("icon", { length: 40 }).notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  name: varchar("name", { length: 180 }).notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  categorySlug: varchar("category_slug", { length: 80 }).notNull(),
  priceCents: integer("price_cents").notNull(),
  originalPriceCents: integer("original_price_cents").notNull(),
  installments: integer("installments").notNull().default(3),
  rating: real("rating").notNull().default(4.8),
  reviewCount: integer("review_count").notNull().default(0),
  soldCount: integer("sold_count").notNull().default(0),
  imageUrl: text("image_url").notNull(),
  gallery: jsonb("gallery").$type<string[]>().notNull().default([]),
  badges: jsonb("badges").$type<string[]>().notNull().default([]),
  highlights: jsonb("highlights").$type<string[]>().notNull().default([]),
  specs: jsonb("specs").$type<Spec[]>().notNull().default([]),
  curatorNote: text("curator_note").notNull(),
  coupon: varchar("coupon", { length: 80 }),
  freeShipping: boolean("free_shipping").notNull().default(true),
  featured: boolean("featured").notNull().default(false),
  editorPick: boolean("editor_pick").notNull().default(false),
  shopeeUrl: text("shopee_url").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 240 }).notNull().unique(),
  source: varchar("source", { length: 80 }).notNull().default("site"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const productInterests = pgTable("product_interests", {
  id: serial("id").primaryKey(),
  productSlug: varchar("product_slug", { length: 120 }).notNull(),
  kind: varchar("kind", { length: 40 }).notNull().default("shopee-click"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type CategoryRow = typeof categories.$inferSelect;
export type ProductRow = typeof products.$inferSelect;

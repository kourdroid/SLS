import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // ============================================================
  // 1. ServicesGridBlock — ALTER existing tables
  //    Existing columns: title, description, icon_id, link
  //    New columns:      tab_label, subtitle, image_id
  //    Removed columns:  icon_id (replaced by image_id)
  //    New child table:   highlights
  // ============================================================

  // 1a. Add new columns to the LIVE services table
  await db.execute(sql`
    ALTER TABLE "pages_blocks_services_grid_block_services"
      ADD COLUMN IF NOT EXISTS "tab_label" varchar,
      ADD COLUMN IF NOT EXISTS "subtitle" varchar,
      ADD COLUMN IF NOT EXISTS "image_id" integer;
  `)

  // 1b. Add FK index for image_id on live table
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "pages_blocks_services_grid_block_services_image_idx"
      ON "pages_blocks_services_grid_block_services" USING btree ("image_id");
  `)

  // 1c. Add FK constraint for image_id → media
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_services_grid_block_services"
        ADD CONSTRAINT "pages_blocks_services_grid_block_services_image_id_fk"
        FOREIGN KEY ("image_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // 1d. Create highlights child table (LIVE)
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "pages_blocks_services_grid_block_services_highlights" (
      "_order" integer NOT NULL,
      "_parent_id" varchar NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "text" varchar
    );
  `)

  // 1e. Indexes for highlights child table
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "pages_blocks_svc_highlights_order_idx"
      ON "pages_blocks_services_grid_block_services_highlights" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "pages_blocks_svc_highlights_parent_id_idx"
      ON "pages_blocks_services_grid_block_services_highlights" USING btree ("_parent_id");
  `)

  // 1f. FK for highlights → parent services row
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_services_grid_block_services_highlights"
        ADD CONSTRAINT "pages_blocks_svc_highlights_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "pages_blocks_services_grid_block_services"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // ============================================================
  // 1-V. ServicesGridBlock — VERSIONED tables (_pages_v)
  // ============================================================

  // 1-Va. Add new columns to the VERSIONED services table
  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_services_grid_block_services"
      ADD COLUMN IF NOT EXISTS "tab_label" varchar,
      ADD COLUMN IF NOT EXISTS "subtitle" varchar,
      ADD COLUMN IF NOT EXISTS "image_id" integer;
  `)

  // 1-Vb. Add FK index for image_id on versioned table
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_services_grid_block_services_image_idx"
      ON "_pages_v_blocks_services_grid_block_services" USING btree ("image_id");
  `)

  // 1-Vc. Add FK constraint for image_id → media on versioned table
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_services_grid_block_services"
        ADD CONSTRAINT "_pages_v_blocks_svc_services_image_id_fk"
        FOREIGN KEY ("image_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // 1-Vd. Create highlights child table (VERSIONED)
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_services_grid_block_services_highlights" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "text" varchar,
      "_uuid" varchar
    );
  `)

  // 1-Ve. Indexes for versioned highlights table
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_svc_highlights_order_idx"
      ON "_pages_v_blocks_services_grid_block_services_highlights" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_svc_highlights_parent_id_idx"
      ON "_pages_v_blocks_services_grid_block_services_highlights" USING btree ("_parent_id");
  `)

  // 1-Vf. FK for versioned highlights → parent versioned services row
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_services_grid_block_services_highlights"
        ADD CONSTRAINT "_pages_v_blocks_svc_highlights_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "_pages_v_blocks_services_grid_block_services"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // ============================================================
  // 2. ContactBlock — CREATE new tables (LIVE)
  // ============================================================

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "pages_blocks_contact_block" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_path" text NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "hero_text" varchar,
      "contact_info_heading" varchar,
      "contact_info_phone" varchar,
      "contact_info_email" varchar,
      "contact_info_office_address" varchar,
      "contact_info_warehouse_address" varchar,
      "contact_info_twitter_link" varchar,
      "contact_info_linkedin_link" varchar,
      "form_section_heading" varchar,
      "form_section_description" varchar,
      "block_name" varchar
    );
  `)

  // ContactBlock indexes (LIVE)
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "pages_blocks_contact_block_order_idx"
      ON "pages_blocks_contact_block" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "pages_blocks_contact_block_parent_id_idx"
      ON "pages_blocks_contact_block" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "pages_blocks_contact_block_path_idx"
      ON "pages_blocks_contact_block" USING btree ("_path");
  `)

  // ContactBlock FK → pages
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_contact_block"
        ADD CONSTRAINT "pages_blocks_contact_block_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "pages"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // ============================================================
  // 2-V. ContactBlock — CREATE new tables (VERSIONED)
  // ============================================================

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_contact_block" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_path" text NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "hero_text" varchar,
      "contact_info_heading" varchar,
      "contact_info_phone" varchar,
      "contact_info_email" varchar,
      "contact_info_office_address" varchar,
      "contact_info_warehouse_address" varchar,
      "contact_info_twitter_link" varchar,
      "contact_info_linkedin_link" varchar,
      "form_section_heading" varchar,
      "form_section_description" varchar,
      "_uuid" varchar,
      "block_name" varchar
    );
  `)

  // ContactBlock indexes (VERSIONED)
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_contact_block_order_idx"
      ON "_pages_v_blocks_contact_block" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_contact_block_parent_id_idx"
      ON "_pages_v_blocks_contact_block" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_contact_block_path_idx"
      ON "_pages_v_blocks_contact_block" USING btree ("_path");
  `)

  // ContactBlock FK → _pages_v
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_contact_block"
        ADD CONSTRAINT "_pages_v_blocks_contact_block_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "_pages_v"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  // ============================================================
  // Reverse ContactBlock (VERSIONED)
  // ============================================================
  await db.execute(sql`
    DROP TABLE IF EXISTS "_pages_v_blocks_contact_block" CASCADE;
  `)

  // ============================================================
  // Reverse ContactBlock (LIVE)
  // ============================================================
  await db.execute(sql`
    DROP TABLE IF EXISTS "pages_blocks_contact_block" CASCADE;
  `)

  // ============================================================
  // Reverse ServicesGrid highlights (VERSIONED)
  // ============================================================
  await db.execute(sql`
    DROP TABLE IF EXISTS "_pages_v_blocks_services_grid_block_services_highlights" CASCADE;
  `)

  // ============================================================
  // Reverse ServicesGrid new columns (VERSIONED)
  // ============================================================
  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_services_grid_block_services"
      DROP COLUMN IF EXISTS "tab_label",
      DROP COLUMN IF EXISTS "subtitle",
      DROP COLUMN IF EXISTS "image_id";
  `)

  // ============================================================
  // Reverse ServicesGrid highlights (LIVE)
  // ============================================================
  await db.execute(sql`
    DROP TABLE IF EXISTS "pages_blocks_services_grid_block_services_highlights" CASCADE;
  `)

  // ============================================================
  // Reverse ServicesGrid new columns (LIVE)
  // ============================================================
  await db.execute(sql`
    ALTER TABLE "pages_blocks_services_grid_block_services"
      DROP COLUMN IF EXISTS "tab_label",
      DROP COLUMN IF EXISTS "subtitle",
      DROP COLUMN IF EXISTS "image_id";
  `)
}

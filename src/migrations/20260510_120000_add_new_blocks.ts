import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // ============================================================
  // 1. AboutDetailsBlock — LIVE table
  //    Groups: ceoSection (image, name, title, quote)
  //            companySection (videoThumbnail, title, description)
  // ============================================================

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "pages_blocks_about_details_block" (
      "_order"                            integer  NOT NULL,
      "_parent_id"                        integer  NOT NULL,
      "_path"                             text     NOT NULL,
      "id"                                varchar  PRIMARY KEY NOT NULL,
      "heading"                           varchar,
      "ceo_section_image_id"              integer,
      "ceo_section_name"                  varchar,
      "ceo_section_title"                 varchar,
      "ceo_section_quote"                 varchar,
      "company_section_video_thumbnail_id" integer,
      "company_section_title"             varchar,
      "company_section_description"       varchar,
      "block_name"                        varchar
    );
  `)

  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "pages_blocks_about_details_block_order_idx"
      ON "pages_blocks_about_details_block" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "pages_blocks_about_details_block_parent_id_idx"
      ON "pages_blocks_about_details_block" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "pages_blocks_about_details_block_path_idx"
      ON "pages_blocks_about_details_block" USING btree ("_path");
    CREATE INDEX IF NOT EXISTS "pages_blocks_about_details_block_ceo_image_idx"
      ON "pages_blocks_about_details_block" USING btree ("ceo_section_image_id");
    CREATE INDEX IF NOT EXISTS "pages_blocks_about_details_block_company_video_idx"
      ON "pages_blocks_about_details_block" USING btree ("company_section_video_thumbnail_id");
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_about_details_block"
        ADD CONSTRAINT "pages_blocks_about_details_block_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "pages"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_about_details_block"
        ADD CONSTRAINT "pages_blocks_about_details_block_ceo_image_id_fk"
        FOREIGN KEY ("ceo_section_image_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_about_details_block"
        ADD CONSTRAINT "pages_blocks_about_details_block_company_video_thumbnail_id_fk"
        FOREIGN KEY ("company_section_video_thumbnail_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // ── AboutDetailsBlock VERSIONED ─────────────────────────────────
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_about_details_block" (
      "_order"                            integer  NOT NULL,
      "_parent_id"                        integer  NOT NULL,
      "_path"                             text     NOT NULL,
      "id"                                serial   PRIMARY KEY NOT NULL,
      "heading"                           varchar,
      "ceo_section_image_id"              integer,
      "ceo_section_name"                  varchar,
      "ceo_section_title"                 varchar,
      "ceo_section_quote"                 varchar,
      "company_section_video_thumbnail_id" integer,
      "company_section_title"             varchar,
      "company_section_description"       varchar,
      "_uuid"                             varchar,
      "block_name"                        varchar
    );
  `)

  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_details_block_order_idx"
      ON "_pages_v_blocks_about_details_block" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_details_block_parent_id_idx"
      ON "_pages_v_blocks_about_details_block" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_details_block_path_idx"
      ON "_pages_v_blocks_about_details_block" USING btree ("_path");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_details_block_ceo_image_idx"
      ON "_pages_v_blocks_about_details_block" USING btree ("ceo_section_image_id");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_details_block_company_video_idx"
      ON "_pages_v_blocks_about_details_block" USING btree ("company_section_video_thumbnail_id");
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_about_details_block"
        ADD CONSTRAINT "_pages_v_blocks_about_details_block_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "_pages_v"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_about_details_block"
        ADD CONSTRAINT "_pages_v_blocks_about_details_block_ceo_image_id_fk"
        FOREIGN KEY ("ceo_section_image_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_about_details_block"
        ADD CONSTRAINT "_pages_v_blocks_about_details_block_company_video_thumbnail_id_fk"
        FOREIGN KEY ("company_section_video_thumbnail_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // ============================================================
  // 2. OurAdnBlock — LIVE main table
  //    Scalar fields: heading, mission_text, vision_text, values_title
  //    Child array:   values (title, icon_type, custom_icon_id)
  // ============================================================

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "pages_blocks_our_adn_block" (
      "_order"        integer  NOT NULL,
      "_parent_id"    integer  NOT NULL,
      "_path"         text     NOT NULL,
      "id"            varchar  PRIMARY KEY NOT NULL,
      "heading"       varchar,
      "mission_text"  varchar,
      "vision_text"   varchar,
      "values_title"  varchar,
      "block_name"    varchar
    );
  `)

  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "pages_blocks_our_adn_block_order_idx"
      ON "pages_blocks_our_adn_block" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "pages_blocks_our_adn_block_parent_id_idx"
      ON "pages_blocks_our_adn_block" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "pages_blocks_our_adn_block_path_idx"
      ON "pages_blocks_our_adn_block" USING btree ("_path");
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_our_adn_block"
        ADD CONSTRAINT "pages_blocks_our_adn_block_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "pages"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // OurAdnBlock values child table (LIVE)
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "pages_blocks_our_adn_block_values" (
      "_order"          integer  NOT NULL,
      "_parent_id"      varchar  NOT NULL,
      "id"              varchar  PRIMARY KEY NOT NULL,
      "title"           varchar,
      "icon_type"       varchar,
      "custom_icon_id"  integer
    );
  `)

  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "pages_blocks_our_adn_block_values_order_idx"
      ON "pages_blocks_our_adn_block_values" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "pages_blocks_our_adn_block_values_parent_id_idx"
      ON "pages_blocks_our_adn_block_values" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "pages_blocks_our_adn_block_values_custom_icon_idx"
      ON "pages_blocks_our_adn_block_values" USING btree ("custom_icon_id");
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_our_adn_block_values"
        ADD CONSTRAINT "pages_blocks_our_adn_block_values_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "pages_blocks_our_adn_block"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_our_adn_block_values"
        ADD CONSTRAINT "pages_blocks_our_adn_block_values_custom_icon_id_fk"
        FOREIGN KEY ("custom_icon_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // ── OurAdnBlock VERSIONED ───────────────────────────────────────
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_our_adn_block" (
      "_order"        integer  NOT NULL,
      "_parent_id"    integer  NOT NULL,
      "_path"         text     NOT NULL,
      "id"            serial   PRIMARY KEY NOT NULL,
      "heading"       varchar,
      "mission_text"  varchar,
      "vision_text"   varchar,
      "values_title"  varchar,
      "_uuid"         varchar,
      "block_name"    varchar
    );
  `)

  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_our_adn_block_order_idx"
      ON "_pages_v_blocks_our_adn_block" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_our_adn_block_parent_id_idx"
      ON "_pages_v_blocks_our_adn_block" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_our_adn_block_path_idx"
      ON "_pages_v_blocks_our_adn_block" USING btree ("_path");
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_our_adn_block"
        ADD CONSTRAINT "_pages_v_blocks_our_adn_block_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "_pages_v"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // OurAdnBlock values child table (VERSIONED)
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_our_adn_block_values" (
      "_order"          integer  NOT NULL,
      "_parent_id"      integer  NOT NULL,
      "id"              serial   PRIMARY KEY NOT NULL,
      "title"           varchar,
      "icon_type"       varchar,
      "custom_icon_id"  integer,
      "_uuid"           varchar
    );
  `)

  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_our_adn_block_values_order_idx"
      ON "_pages_v_blocks_our_adn_block_values" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_our_adn_block_values_parent_id_idx"
      ON "_pages_v_blocks_our_adn_block_values" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_our_adn_block_values_custom_icon_idx"
      ON "_pages_v_blocks_our_adn_block_values" USING btree ("custom_icon_id");
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_our_adn_block_values"
        ADD CONSTRAINT "_pages_v_blocks_our_adn_block_values_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "_pages_v_blocks_our_adn_block"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_our_adn_block_values"
        ADD CONSTRAINT "_pages_v_blocks_our_adn_block_values_custom_icon_id_fk"
        FOREIGN KEY ("custom_icon_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // ============================================================
  // 3. UseCaseGridBlock — LIVE main table
  //    Scalar fields: heading
  //    Child array:   use_cases (title, quote, image_id)
  // ============================================================

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "pages_blocks_use_case_grid_block" (
      "_order"      integer  NOT NULL,
      "_parent_id"  integer  NOT NULL,
      "_path"       text     NOT NULL,
      "id"          varchar  PRIMARY KEY NOT NULL,
      "heading"     varchar,
      "block_name"  varchar
    );
  `)

  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "pages_blocks_use_case_grid_block_order_idx"
      ON "pages_blocks_use_case_grid_block" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "pages_blocks_use_case_grid_block_parent_id_idx"
      ON "pages_blocks_use_case_grid_block" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "pages_blocks_use_case_grid_block_path_idx"
      ON "pages_blocks_use_case_grid_block" USING btree ("_path");
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_use_case_grid_block"
        ADD CONSTRAINT "pages_blocks_use_case_grid_block_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "pages"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // UseCaseGridBlock use_cases child table (LIVE)
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "pages_blocks_use_case_grid_block_use_cases" (
      "_order"      integer  NOT NULL,
      "_parent_id"  varchar  NOT NULL,
      "id"          varchar  PRIMARY KEY NOT NULL,
      "title"       varchar,
      "quote"       varchar,
      "image_id"    integer
    );
  `)

  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "pages_blocks_use_case_grid_block_use_cases_order_idx"
      ON "pages_blocks_use_case_grid_block_use_cases" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "pages_blocks_use_case_grid_block_use_cases_parent_id_idx"
      ON "pages_blocks_use_case_grid_block_use_cases" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "pages_blocks_use_case_grid_block_use_cases_image_idx"
      ON "pages_blocks_use_case_grid_block_use_cases" USING btree ("image_id");
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_use_case_grid_block_use_cases"
        ADD CONSTRAINT "pages_blocks_use_case_grid_block_use_cases_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "pages_blocks_use_case_grid_block"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_use_case_grid_block_use_cases"
        ADD CONSTRAINT "pages_blocks_use_case_grid_block_use_cases_image_id_fk"
        FOREIGN KEY ("image_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // ── UseCaseGridBlock VERSIONED ─────────────────────────────────
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_use_case_grid_block" (
      "_order"      integer  NOT NULL,
      "_parent_id"  integer  NOT NULL,
      "_path"       text     NOT NULL,
      "id"          serial   PRIMARY KEY NOT NULL,
      "heading"     varchar,
      "_uuid"       varchar,
      "block_name"  varchar
    );
  `)

  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_use_case_grid_block_order_idx"
      ON "_pages_v_blocks_use_case_grid_block" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_use_case_grid_block_parent_id_idx"
      ON "_pages_v_blocks_use_case_grid_block" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_use_case_grid_block_path_idx"
      ON "_pages_v_blocks_use_case_grid_block" USING btree ("_path");
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_use_case_grid_block"
        ADD CONSTRAINT "_pages_v_blocks_use_case_grid_block_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "_pages_v"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // UseCaseGridBlock use_cases child table (VERSIONED)
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "_pages_v_blocks_use_case_grid_block_use_cases" (
      "_order"      integer  NOT NULL,
      "_parent_id"  integer  NOT NULL,
      "id"          serial   PRIMARY KEY NOT NULL,
      "title"       varchar,
      "quote"       varchar,
      "image_id"    integer,
      "_uuid"       varchar
    );
  `)

  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_use_case_grid_block_use_cases_order_idx"
      ON "_pages_v_blocks_use_case_grid_block_use_cases" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_use_case_grid_block_use_cases_parent_id_idx"
      ON "_pages_v_blocks_use_case_grid_block_use_cases" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_use_case_grid_block_use_cases_image_idx"
      ON "_pages_v_blocks_use_case_grid_block_use_cases" USING btree ("image_id");
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_use_case_grid_block_use_cases"
        ADD CONSTRAINT "_pages_v_blocks_use_case_grid_block_use_cases_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "_pages_v_blocks_use_case_grid_block"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_use_case_grid_block_use_cases"
        ADD CONSTRAINT "_pages_v_blocks_use_case_grid_block_use_cases_image_id_fk"
        FOREIGN KEY ("image_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  // Drop in reverse order (child tables first, then parents)

  // UseCaseGridBlock
  await db.execute(sql`DROP TABLE IF EXISTS "_pages_v_blocks_use_case_grid_block_use_cases" CASCADE;`)
  await db.execute(sql`DROP TABLE IF EXISTS "_pages_v_blocks_use_case_grid_block" CASCADE;`)
  await db.execute(sql`DROP TABLE IF EXISTS "pages_blocks_use_case_grid_block_use_cases" CASCADE;`)
  await db.execute(sql`DROP TABLE IF EXISTS "pages_blocks_use_case_grid_block" CASCADE;`)

  // OurAdnBlock
  await db.execute(sql`DROP TABLE IF EXISTS "_pages_v_blocks_our_adn_block_values" CASCADE;`)
  await db.execute(sql`DROP TABLE IF EXISTS "_pages_v_blocks_our_adn_block" CASCADE;`)
  await db.execute(sql`DROP TABLE IF EXISTS "pages_blocks_our_adn_block_values" CASCADE;`)
  await db.execute(sql`DROP TABLE IF EXISTS "pages_blocks_our_adn_block" CASCADE;`)

  // AboutDetailsBlock
  await db.execute(sql`DROP TABLE IF EXISTS "_pages_v_blocks_about_details_block" CASCADE;`)
  await db.execute(sql`DROP TABLE IF EXISTS "pages_blocks_about_details_block" CASCADE;`)
}

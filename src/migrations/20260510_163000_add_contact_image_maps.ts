import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // Add hero_image_id and google_maps_url to live table
  await db.execute(sql`
    ALTER TABLE "pages_blocks_contact_block" ADD COLUMN IF NOT EXISTS "hero_image_id" integer;
    ALTER TABLE "pages_blocks_contact_block" ADD COLUMN IF NOT EXISTS "google_maps_url" varchar;
  `)

  // Add hero_image_id and google_maps_url to versioned table
  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_contact_block" ADD COLUMN IF NOT EXISTS "hero_image_id" integer;
    ALTER TABLE "_pages_v_blocks_contact_block" ADD COLUMN IF NOT EXISTS "google_maps_url" varchar;
  `)

  // Foreign key: live table → media
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_contact_block"
        ADD CONSTRAINT "pages_blocks_contact_block_hero_image_id_fk"
        FOREIGN KEY ("hero_image_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // Foreign key: versioned table → media
  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_contact_block"
        ADD CONSTRAINT "_pages_v_blocks_contact_block_hero_image_id_fk"
        FOREIGN KEY ("hero_image_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  // Indexes
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "pages_blocks_contact_block_hero_image_idx"
      ON "pages_blocks_contact_block" USING btree ("hero_image_id");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_contact_block_hero_image_idx"
      ON "_pages_v_blocks_contact_block" USING btree ("hero_image_id");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "pages_blocks_contact_block" DROP CONSTRAINT IF EXISTS "pages_blocks_contact_block_hero_image_id_fk";
    ALTER TABLE "_pages_v_blocks_contact_block" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_contact_block_hero_image_id_fk";

    DROP INDEX IF EXISTS "pages_blocks_contact_block_hero_image_idx";
    DROP INDEX IF EXISTS "_pages_v_blocks_contact_block_hero_image_idx";

    ALTER TABLE "pages_blocks_contact_block" DROP COLUMN IF EXISTS "hero_image_id";
    ALTER TABLE "pages_blocks_contact_block" DROP COLUMN IF EXISTS "google_maps_url";

    ALTER TABLE "_pages_v_blocks_contact_block" DROP COLUMN IF EXISTS "hero_image_id";
    ALTER TABLE "_pages_v_blocks_contact_block" DROP COLUMN IF EXISTS "google_maps_url";
  `)
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "pages_blocks_timeline_block" ADD COLUMN "background_image_id" integer;
    ALTER TABLE "pages_blocks_timeline_block" ADD COLUMN "background_opacity" numeric;

    ALTER TABLE "_pages_v_blocks_timeline_block" ADD COLUMN "background_image_id" integer;
    ALTER TABLE "_pages_v_blocks_timeline_block" ADD COLUMN "background_opacity" numeric;
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "pages_blocks_timeline_block"
        ADD CONSTRAINT "pages_blocks_timeline_block_background_image_id_fk"
        FOREIGN KEY ("background_image_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  await db.execute(sql`
    DO $$ BEGIN
      ALTER TABLE "_pages_v_blocks_timeline_block"
        ADD CONSTRAINT "_pages_v_blocks_timeline_block_background_image_id_fk"
        FOREIGN KEY ("background_image_id") REFERENCES "media"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)

  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "pages_blocks_timeline_block_bg_image_idx"
      ON "pages_blocks_timeline_block" USING btree ("background_image_id");
    CREATE INDEX IF NOT EXISTS "_pages_v_blocks_timeline_block_bg_image_idx"
      ON "_pages_v_blocks_timeline_block" USING btree ("background_image_id");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "pages_blocks_timeline_block" DROP CONSTRAINT IF EXISTS "pages_blocks_timeline_block_background_image_id_fk";
    ALTER TABLE "_pages_v_blocks_timeline_block" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_timeline_block_background_image_id_fk";

    DROP INDEX IF EXISTS "pages_blocks_timeline_block_bg_image_idx";
    DROP INDEX IF EXISTS "_pages_v_blocks_timeline_block_bg_image_idx";

    ALTER TABLE "pages_blocks_timeline_block" DROP COLUMN IF EXISTS "background_image_id";
    ALTER TABLE "pages_blocks_timeline_block" DROP COLUMN IF EXISTS "background_opacity";

    ALTER TABLE "_pages_v_blocks_timeline_block" DROP COLUMN IF EXISTS "background_image_id";
    ALTER TABLE "_pages_v_blocks_timeline_block" DROP COLUMN IF EXISTS "background_opacity";
  `)
}

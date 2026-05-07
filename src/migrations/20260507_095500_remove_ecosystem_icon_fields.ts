import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // ============================================================
  // Remove icon (upload/relationship) columns from ecosystem block cards.
  // Images are now hardcoded in the frontend; only text is CMS-editable.
  // ============================================================

  // ── LIVE tables ────────────────────────────────────────────────
  await db.execute(sql`
    ALTER TABLE "pages_blocks_ecosystem_block"
      DROP COLUMN IF EXISTS "card1_icon_id",
      DROP COLUMN IF EXISTS "card2_icon_id",
      DROP COLUMN IF EXISTS "card3_icon_id",
      DROP COLUMN IF EXISTS "card4_icon_id",
      DROP COLUMN IF EXISTS "card5_icon_id",
      DROP COLUMN IF EXISTS "card6_icon_id",
      DROP COLUMN IF EXISTS "card7_icon_id";
  `)

  // ── VERSIONED tables ───────────────────────────────────────────
  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_ecosystem_block"
      DROP COLUMN IF EXISTS "card1_icon_id",
      DROP COLUMN IF EXISTS "card2_icon_id",
      DROP COLUMN IF EXISTS "card3_icon_id",
      DROP COLUMN IF EXISTS "card4_icon_id",
      DROP COLUMN IF EXISTS "card5_icon_id",
      DROP COLUMN IF EXISTS "card6_icon_id",
      DROP COLUMN IF EXISTS "card7_icon_id";
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  // ── Restore icon columns on LIVE table ─────────────────────────
  await db.execute(sql`
    ALTER TABLE "pages_blocks_ecosystem_block"
      ADD COLUMN IF NOT EXISTS "card1_icon_id" integer,
      ADD COLUMN IF NOT EXISTS "card2_icon_id" integer,
      ADD COLUMN IF NOT EXISTS "card3_icon_id" integer,
      ADD COLUMN IF NOT EXISTS "card4_icon_id" integer,
      ADD COLUMN IF NOT EXISTS "card5_icon_id" integer,
      ADD COLUMN IF NOT EXISTS "card6_icon_id" integer,
      ADD COLUMN IF NOT EXISTS "card7_icon_id" integer;
  `)

  // ── Restore icon columns on VERSIONED table ────────────────────
  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_ecosystem_block"
      ADD COLUMN IF NOT EXISTS "card1_icon_id" integer,
      ADD COLUMN IF NOT EXISTS "card2_icon_id" integer,
      ADD COLUMN IF NOT EXISTS "card3_icon_id" integer,
      ADD COLUMN IF NOT EXISTS "card4_icon_id" integer,
      ADD COLUMN IF NOT EXISTS "card5_icon_id" integer,
      ADD COLUMN IF NOT EXISTS "card6_icon_id" integer,
      ADD COLUMN IF NOT EXISTS "card7_icon_id" integer;
  `)
}

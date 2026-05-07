import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // ============================================================
  // Sync the ecosystem block tables on production (Supabase).
  //
  // Background: The block was refactored from a dynamic "nodes" array
  // to 7 fixed card group fields (card1–card7). Production DB still has
  // the old schema and is missing the card*_label / card*_description
  // columns that Payload now expects.
  //
  // This migration:
  //   1. Adds all card text columns (IF NOT EXISTS — safe to re-run)
  //   2. Drops old icon_id columns (IF EXISTS — safe if they never existed)
  //   3. Drops old "nodes" child table if it exists from a prior schema
  // ============================================================

  // ── LIVE table ─────────────────────────────────────────────────
  await db.execute(sql`
    ALTER TABLE "pages_blocks_ecosystem_block"
      ADD COLUMN IF NOT EXISTS "card1_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card1_description" varchar,
      ADD COLUMN IF NOT EXISTS "card2_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card2_description" varchar,
      ADD COLUMN IF NOT EXISTS "card3_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card3_description" varchar,
      ADD COLUMN IF NOT EXISTS "card4_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card4_description" varchar,
      ADD COLUMN IF NOT EXISTS "card5_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card5_description" varchar,
      ADD COLUMN IF NOT EXISTS "card6_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card6_description" varchar,
      ADD COLUMN IF NOT EXISTS "card7_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card7_description" varchar;
  `)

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

  // Drop old "nodes" child table if it exists from a previous dynamic schema
  await db.execute(sql`
    DROP TABLE IF EXISTS "pages_blocks_ecosystem_block_nodes" CASCADE;
  `)

  // ── VERSIONED table ────────────────────────────────────────────
  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_ecosystem_block"
      ADD COLUMN IF NOT EXISTS "card1_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card1_description" varchar,
      ADD COLUMN IF NOT EXISTS "card2_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card2_description" varchar,
      ADD COLUMN IF NOT EXISTS "card3_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card3_description" varchar,
      ADD COLUMN IF NOT EXISTS "card4_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card4_description" varchar,
      ADD COLUMN IF NOT EXISTS "card5_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card5_description" varchar,
      ADD COLUMN IF NOT EXISTS "card6_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card6_description" varchar,
      ADD COLUMN IF NOT EXISTS "card7_label"       varchar,
      ADD COLUMN IF NOT EXISTS "card7_description" varchar;
  `)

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

  await db.execute(sql`
    DROP TABLE IF EXISTS "_pages_v_blocks_ecosystem_block_nodes" CASCADE;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  // Remove the card columns we added
  await db.execute(sql`
    ALTER TABLE "pages_blocks_ecosystem_block"
      DROP COLUMN IF EXISTS "card1_label",
      DROP COLUMN IF EXISTS "card1_description",
      DROP COLUMN IF EXISTS "card2_label",
      DROP COLUMN IF EXISTS "card2_description",
      DROP COLUMN IF EXISTS "card3_label",
      DROP COLUMN IF EXISTS "card3_description",
      DROP COLUMN IF EXISTS "card4_label",
      DROP COLUMN IF EXISTS "card4_description",
      DROP COLUMN IF EXISTS "card5_label",
      DROP COLUMN IF EXISTS "card5_description",
      DROP COLUMN IF EXISTS "card6_label",
      DROP COLUMN IF EXISTS "card6_description",
      DROP COLUMN IF EXISTS "card7_label",
      DROP COLUMN IF EXISTS "card7_description";
  `)

  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_ecosystem_block"
      DROP COLUMN IF EXISTS "card1_label",
      DROP COLUMN IF EXISTS "card1_description",
      DROP COLUMN IF EXISTS "card2_label",
      DROP COLUMN IF EXISTS "card2_description",
      DROP COLUMN IF EXISTS "card3_label",
      DROP COLUMN IF EXISTS "card3_description",
      DROP COLUMN IF EXISTS "card4_label",
      DROP COLUMN IF EXISTS "card4_description",
      DROP COLUMN IF EXISTS "card5_label",
      DROP COLUMN IF EXISTS "card5_description",
      DROP COLUMN IF EXISTS "card6_label",
      DROP COLUMN IF EXISTS "card6_description",
      DROP COLUMN IF EXISTS "card7_label",
      DROP COLUMN IF EXISTS "card7_description";
  `)
}

import * as migration_20260426_223357 from './20260426_223357';
import * as migration_20260504_234315_add_media_image_sizes from './20260504_234315_add_media_image_sizes';
import * as migration_20260505_012100_update_blocks from './20260505_012100_update_blocks';
import * as migration_20260507_095500_remove_ecosystem_icon_fields from './20260507_095500_remove_ecosystem_icon_fields';
import * as migration_20260507_103500_fix_ecosystem_block_schema from './20260507_103500_fix_ecosystem_block_schema';
import * as migration_20260510_120000_add_new_blocks from './20260510_120000_add_new_blocks';
import * as migration_20260510_150000_add_timeline_background from './20260510_150000_add_timeline_background';
import * as migration_20260510_163000_add_contact_image_maps from './20260510_163000_add_contact_image_maps';

export const migrations = [
  {
    up: migration_20260426_223357.up,
    down: migration_20260426_223357.down,
    name: '20260426_223357',
  },
  {
    up: migration_20260504_234315_add_media_image_sizes.up,
    down: migration_20260504_234315_add_media_image_sizes.down,
    name: '20260504_234315_add_media_image_sizes'
  },
  {
    up: migration_20260505_012100_update_blocks.up,
    down: migration_20260505_012100_update_blocks.down,
    name: '20260505_012100_update_blocks'
  },
  {
    up: migration_20260507_095500_remove_ecosystem_icon_fields.up,
    down: migration_20260507_095500_remove_ecosystem_icon_fields.down,
    name: '20260507_095500_remove_ecosystem_icon_fields'
  },
  {
    up: migration_20260507_103500_fix_ecosystem_block_schema.up,
    down: migration_20260507_103500_fix_ecosystem_block_schema.down,
    name: '20260507_103500_fix_ecosystem_block_schema'
  },
  {
    up: migration_20260510_120000_add_new_blocks.up,
    down: migration_20260510_120000_add_new_blocks.down,
    name: '20260510_120000_add_new_blocks'
  },
  {
    up: migration_20260510_150000_add_timeline_background.up,
    down: migration_20260510_150000_add_timeline_background.down,
    name: '20260510_150000_add_timeline_background'
  },
  {
    up: migration_20260510_163000_add_contact_image_maps.up,
    down: migration_20260510_163000_add_contact_image_maps.down,
    name: '20260510_163000_add_contact_image_maps'
  },
];

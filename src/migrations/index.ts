import * as migration_20260426_223357 from './20260426_223357';
import * as migration_20260504_234315_add_media_image_sizes from './20260504_234315_add_media_image_sizes';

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
];

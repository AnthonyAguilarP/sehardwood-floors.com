<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'bxxfrsix_wp191' );

/** Database username */
define( 'DB_USER', 'bxxfrsix_wp191' );

/** Database password */
define( 'DB_PASSWORD', 'up6(9NSV9[' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'ddghj1rkfsjt86tapbdz9b9xzrxvzjqcjyllofflnhtzsrhpccdyz5tawesdrevb' );
define( 'SECURE_AUTH_KEY',  'zpwoyuz09kdozqef7u4mjh0xpfwktrlkvbaph3joah6bghll7zpgn4whvcgf6peu' );
define( 'LOGGED_IN_KEY',    'wluz9ll9w0i3hsayw5slidehdzmmb5le0z5oli0do30dkfcnthnlwfdrdghwmipf' );
define( 'NONCE_KEY',        'h4btzrsvhcnxjijoswb38vcecvs9exseb6clwcaeucjgvsyxtgwaukhdyqf0ge8g' );
define( 'AUTH_SALT',        'owxe4nsxclr9aeplnkq9jcecnuaalsmsuon3qdwjida8m79mojn5ykdlv9xsq0my' );
define( 'SECURE_AUTH_SALT', '8h1gbsu3al3a36tg1ax2fnhywqcus7biahfc0ft8eodcmpggshcq7wtkud3btbxh' );
define( 'LOGGED_IN_SALT',   'o8gfqhkewlgpqymuulqoi5i7k0aowuk2bazqvrm08fkeq6awmta9lmthdn7dvjh2' );
define( 'NONCE_SALT',       'a0wvf0zgjhzghb8m9j6muhpjodstug3w2z4hphijjtjq3g4buzffrzehfnrwiydj' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp3s_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';

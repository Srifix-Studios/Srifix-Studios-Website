# Srifix Studios for WordPress

Upload srifix-studios.zip through Plugins → Add Plugin → Upload Plugin, then activate and clear the WordPress page cache. Requires a root-domain WordPress installation with pretty permalinks. The plugin serves its own HTML on /, /get-started, /services and /about. Theme and plugin output through wp_head and wp_footer (including analytics or cookie banners) will not appear on those pages. Other URLs including /contact/ remain with WordPress.

Deactivate and clear caches to restore the previous views. No DNS or database migration is involved. Verify delivery to the inbox linked to the Web3Forms public access key separately before relying on contact requests.

To refresh the snapshot after source changes run npm ci, npm run build and python3 wordpress/package.py from the repository root, then upload the new ZIP to replace the installed plugin.

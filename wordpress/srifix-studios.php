<?php
/**
 * Plugin Name: Srifix Studios
 * Description: Serves the bundled studio website at /, /about, /services and /get-started. Deactivate to restore the WordPress views.
 * Version: 1.0.2
 * Requires PHP: 7.4
 * Update URI: false
 */
defined('ABSPATH') || exit;

add_action('template_redirect', static function () {
    if (!in_array($_SERVER['REQUEST_METHOD'], ['GET', 'HEAD'], true)
        || is_admin() || is_feed() || is_preview() || is_customize_preview()
        || is_search() || is_embed() || is_trackback()
        || isset($_GET['rest_route']) || isset($_GET['p']) || isset($_GET['page_id'])) {
        return;
    }

    $path = wp_parse_url(wp_unslash($_SERVER['REQUEST_URI']), PHP_URL_PATH);
    if (!in_array($path, ['/', '/about', '/about/', '/services', '/services/', '/work', '/work/', '/blog', '/blog/', '/careers', '/careers/', '/get-started', '/get-started/'], true)) {
        return;
    }

    $index = __DIR__ . '/dist/index.html';
    if (!is_readable($index)) {
        return;
    }
    $html = file_get_contents($index);
    if (!$html) {
        return;
    }
    status_header(200);
    header('Content-Type: text/html; charset=UTF-8');
    if ($_SERVER['REQUEST_METHOD'] !== 'HEAD') {
        echo str_replace('="/assets/', '="' . esc_url(plugins_url('dist/assets/', __FILE__)), $html);
    }
    exit;
}, 0);

<?php
/**
 * RankHive Theme Functions
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly
}

function rankhive_setup() {
    // Add default Title Tag support
    add_theme_support('title-tag');

    // Add Post Thumbnail support
    add_theme_support('post-thumbnails');

    // Add Custom Logo support
    add_theme_support('custom-logo', array(
        'height'      => 60,
        'width'       => 200,
        'flex-height' => true,
        'flex-width'  => true,
    ));

    // Add HTML5 markup support
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
    ));

    // Register Navigation Menus
    register_nav_menus(array(
        'primary' => __('Primary Navigation', 'rankhive'),
        'footer'  => __('Footer Navigation', 'rankhive'),
    ));
}
add_action('after_setup_theme', 'rankhive_setup');

/**
 * Enqueue Styles and Scripts
 */
function rankhive_scripts() {
    // 1. Google Fonts
    wp_enqueue_style(
        'rankhive-google-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap',
        array(),
        null
    );

    // 2. Lucide Icons CDN
    wp_enqueue_script(
        'lucide-icons',
        'https://unpkg.com/lucide@latest/dist/umd/lucide.js',
        array(),
        '0.408.0',
        false // in header so icons are ready
    );

    // 3. Tailwind CSS CDN
    wp_enqueue_script(
        'tailwindcss',
        'https://cdn.tailwindcss.com',
        array(),
        '3.4.1',
        false // in header to prevent unstyled flash
    );

    // 4. Custom Tailwind Config Inline
    $tailwind_config = "
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            background: '#0A0A0A',
            surface: '#111111',
            card: '#1A1A1A',
            border: '#2A2A2A',
            gold: {
              DEFAULT: '#F4B400',
              light: '#F9D35B',
              dark: '#C49200',
            },
            muted: '#A1A1AA',
            foreground: '#FFFFFF',
          },
          fontFamily: {
            sans: ['Inter', 'system-ui', 'sans-serif'],
            display: ['Playfair Display', 'Georgia', 'serif'],
          },
          boxShadow: {
            'gold': '0 0 30px rgba(244, 180, 0, 0.15)',
            'gold-lg': '0 0 60px rgba(244, 180, 0, 0.25)',
          }
        }
      }
    };
    ";
    wp_add_inline_script('tailwindcss', $tailwind_config);

    // 5. Main Theme Stylesheet
    wp_enqueue_style('rankhive-style', get_stylesheet_uri(), array(), '1.0.0');

    // 6. Theme Main JS
    wp_enqueue_script(
        'rankhive-main-js',
        get_template_directory_uri() . '/assets/js/main.js',
        array('lucide-icons'),
        '1.0.0',
        true
    );
}
add_action('wp_enqueue_scripts', 'rankhive_scripts');

/**
 * Register Custom Post Type: Services
 */
function rankhive_register_services_cpt() {
    $labels = array(
        'name'               => __('Services', 'rankhive'),
        'singular_name'      => __('Service', 'rankhive'),
        'menu_name'          => __('SEO Services', 'rankhive'),
        'add_new'            => __('Add New Service', 'rankhive'),
        'add_new_item'       => __('Add New Service', 'rankhive'),
        'edit_item'          => __('Edit Service', 'rankhive'),
        'new_item'           => __('New Service', 'rankhive'),
        'view_item'          => __('View Service', 'rankhive'),
        'search_items'       => __('Search Services', 'rankhive'),
        'not_found'          => __('No services found', 'rankhive'),
        'not_found_in_trash' => __('No services found in Trash', 'rankhive'),
    );

    $args = array(
        'labels'              => $labels,
        'public'              => true,
        'has_archive'         => true,
        'publicly_queryable'  => true,
        'query_var'           => true,
        'rewrite'             => array('slug' => 'services'),
        'capability_type'     => 'post',
        'hierarchical'        => false,
        'menu_icon'           => 'dashicons-chart-line',
        'supports'            => array('title', 'editor', 'thumbnail', 'excerpt'),
        'show_in_rest'        => true,
    );

    register_post_type('service', $args);
}
add_action('init', 'rankhive_register_services_cpt');

/**
 * Breadcrumbs Helper
 */
function rankhive_breadcrumbs() {
    if (is_front_page()) {
        return;
    }

    echo '<nav class="flex items-center space-x-2 text-sm text-muted mb-8" aria-label="Breadcrumb">';
    echo '<a href="' . esc_url(home_url('/')) . '" class="hover:text-gold transition-colors flex items-center gap-1.5">';
    echo '<i data-lucide="home" class="w-4 h-4"></i> Home';
    echo '</a>';

    echo '<i data-lucide="chevron-right" class="w-4 h-4 text-white/20"></i>';

    if (is_singular('service')) {
        echo '<a href="' . esc_url(home_url('/services')) . '" class="hover:text-gold transition-colors">Services</a>';
        echo '<i data-lucide="chevron-right" class="w-4 h-4 text-white/20"></i>';
        echo '<span class="text-white font-medium">' . get_the_title() . '</span>';
    } elseif (is_single()) {
        echo '<a href="' . esc_url(home_url('/blog')) . '" class="hover:text-gold transition-colors">Blog</a>';
        echo '<i data-lucide="chevron-right" class="w-4 h-4 text-white/20"></i>';
        echo '<span class="text-white font-medium line-clamp-1">' . get_the_title() . '</span>';
    } elseif (is_page()) {
        echo '<span class="text-white font-medium">' . get_the_title() . '</span>';
    } elseif (is_home() || is_archive()) {
        echo '<span class="text-white font-medium">Blog</span>';
    }

    echo '</nav>';
}

/**
 * Customizer Settings for RankHive Contact Info & Branding
 */
function rankhive_customize_register($wp_customize) {
    // RankHive Settings Section
    $wp_customize->add_section('rankhive_settings', array(
        'title'    => __('RankHive Settings', 'rankhive'),
        'priority' => 30,
    ));

    // Phone
    $wp_customize->add_setting('rankhive_phone', array(
        'default'           => '+92 306 1878484',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('rankhive_phone', array(
        'label'    => __('Phone Number', 'rankhive'),
        'section'  => 'rankhive_settings',
        'type'     => 'text',
    ));

    // Email
    $wp_customize->add_setting('rankhive_email', array(
        'default'           => 'malikalibinhafeez@gmail.com',
        'sanitize_callback' => 'sanitize_email',
    ));
    $wp_customize->add_control('rankhive_email', array(
        'label'    => __('Email Address', 'rankhive'),
        'section'  => 'rankhive_settings',
        'type'     => 'email',
    ));

    // Address
    $wp_customize->add_setting('rankhive_address', array(
        'default'           => 'Near UVAS Hostels, Lahore, Punjab, Pakistan',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('rankhive_address', array(
        'label'    => __('Address', 'rankhive'),
        'section'  => 'rankhive_settings',
        'type'     => 'text',
    ));
}
add_action('customize_register', 'rankhive_customize_register');

/**
 * RankHive Default Content Helpers
 */
function rankhive_get_phone() {
    return get_theme_mod('rankhive_phone', '+92 306 1878484');
}

function rankhive_get_email() {
    return get_theme_mod('rankhive_email', 'malikalibinhafeez@gmail.com');
}

function rankhive_get_address() {
    return get_theme_mod('rankhive_address', 'Near UVAS Hostels, Lahore, Punjab, Pakistan');
}

/**
 * One-Click Demo Setup in WP Admin
 */
function rankhive_admin_menu() {
    add_theme_page(
        __('RankHive Setup', 'rankhive'),
        __('RankHive Setup', 'rankhive'),
        'manage_options',
        'rankhive-setup',
        'rankhive_setup_page'
    );
}
add_action('admin_menu', 'rankhive_admin_menu');

function rankhive_setup_page() {
    if (isset($_POST['rankhive_install_demo']) && check_admin_referer('rankhive_demo_nonce')) {
        rankhive_create_demo_pages();
        echo '<div class="notice notice-success is-dismissible"><p><strong>Success!</strong> All RankHive pages, navigation menus, and sample data have been created and configured successfully.</p></div>';
    }
    ?>
    <div class="wrap" style="max-width: 800px; padding: 20px; background: #fff; border-radius: 8px; margin-top: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
        <h1 style="color: #111; font-size: 24px; margin-bottom: 10px;">Welcome to RankHive WordPress Theme</h1>
        <p style="color: #555; font-size: 15px; line-height: 1.6;">
            Click the button below to automatically generate all default RankHive pages (<strong>Home, About, Services, Contact, Blog</strong>), set the homepage display, and configure the primary navigation menu.
        </p>
        <hr style="margin: 20px 0; border: 0; border-top: 1px solid #eee;">
        <form method="post">
            <?php wp_nonce_field('rankhive_demo_nonce'); ?>
            <p>
                <input type="submit" name="rankhive_install_demo" class="button button-primary button-hero" value="Import RankHive Demo Pages & Menus" style="background: #F4B400; border-color: #C49200; color: #000; font-weight: bold; text-shadow: none;">
            </p>
        </form>
    </div>
    <?php
}

function rankhive_create_demo_pages() {
    // 1. Create Home Page
    $home_id = get_page_by_path('home');
    if (!$home_id) {
        $home_id = wp_insert_post(array(
            'post_title'     => 'Home',
            'post_name'      => 'home',
            'post_status'    => 'publish',
            'post_type'      => 'page',
            'page_template'  => 'front-page.php',
        ));
    }
    update_option('show_on_front', 'page');
    update_option('page_on_front', $home_id);

    // 2. Create Blog Page
    $blog_id = get_page_by_path('blog');
    if (!$blog_id) {
        $blog_id = wp_insert_post(array(
            'post_title'  => 'Blog',
            'post_name'   => 'blog',
            'post_status' => 'publish',
            'post_type'   => 'page',
        ));
    }
    update_option('page_for_posts', $blog_id);

    // 3. Create About Page
    $about_id = get_page_by_path('about');
    if (!$about_id) {
        wp_insert_post(array(
            'post_title'     => 'About Us',
            'post_name'      => 'about',
            'post_status'    => 'publish',
            'post_type'      => 'page',
            'page_template'  => 'page-about.php',
        ));
    }

    // 4. Create Services Page
    $services_id = get_page_by_path('services');
    if (!$services_id) {
        wp_insert_post(array(
            'post_title'     => 'Services',
            'post_name'      => 'services',
            'post_status'    => 'publish',
            'post_type'      => 'page',
            'page_template'  => 'page-services.php',
        ));
    }

    // 5. Create Contact Page
    $contact_id = get_page_by_path('contact');
    if (!$contact_id) {
        wp_insert_post(array(
            'post_title'     => 'Contact',
            'post_name'      => 'contact',
            'post_status'    => 'publish',
            'post_type'      => 'page',
            'page_template'  => 'page-contact.php',
        ));
    }

    // 6. Set permalinks to Post Name
    global $wp_rewrite;
    $wp_rewrite->set_permalink_structure('/%postname%/');
    flush_rewrite_rules();
}


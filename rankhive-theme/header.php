<?php
/**
 * RankHive Header Template
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?> class="dark">
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="profile" href="https://gmpg.org/xfn/11">
  
  <!-- Geo Tags for Lahore Local SEO -->
  <meta name="geo.region" content="PK-PB" />
  <meta name="geo.placename" content="Lahore" />
  <meta name="geo.position" content="31.5204;74.3587" />
  <meta name="ICBM" content="31.5204, 74.3587" />

  <?php wp_head(); ?>
</head>
<body <?php body_class('bg-[#0A0A0A] text-[#FFFFFF] antialiased selection:bg-gold/30 selection:text-white'); ?>>
<?php wp_body_open(); ?>

<!-- Header / Navigation Bar -->
<header id="site-header" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-20">
      
      <!-- Brand Logo -->
      <a href="<?php echo esc_url(home_url('/')); ?>" class="flex items-center gap-3 group">
        <div class="w-10 h-10 bg-gold rounded-xl flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform duration-200">
          <i data-lucide="zap" class="w-6 h-6 text-black fill-black"></i>
        </div>
        <div>
          <span class="text-xl font-bold text-white font-display tracking-tight">
            Rank<span class="text-gold">Hive</span>
          </span>
          <p class="text-xs text-muted -mt-0.5 hidden sm:block">Software House in Lahore</p>
        </div>
      </a>

      <!-- Desktop Navigation Menu -->
      <nav class="hidden lg:flex items-center gap-1">
        <a href="<?php echo esc_url(home_url('/')); ?>" class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 <?php echo is_front_page() ? 'text-gold bg-gold/10' : 'text-muted hover:text-white hover:bg-white/5'; ?>">
          Home
        </a>
        <a href="<?php echo esc_url(home_url('/about')); ?>" class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 <?php echo is_page('about') ? 'text-gold bg-gold/10' : 'text-muted hover:text-white hover:bg-white/5'; ?>">
          About
        </a>

        <!-- Services Dropdown -->
        <div class="relative group">
          <a href="<?php echo esc_url(home_url('/services')); ?>" class="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 <?php echo (is_page('services') || is_singular('service')) ? 'text-gold bg-gold/10' : 'text-muted hover:text-white hover:bg-white/5'; ?>">
            Services
            <i data-lucide="chevron-down" class="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"></i>
          </a>
          <div class="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
            <div class="w-72 bg-[#111111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-2">
              <a href="<?php echo esc_url(home_url('/services/local-seo-services-lahore')); ?>" class="block px-4 py-2.5 text-sm rounded-xl text-muted hover:text-white hover:bg-white/5 transition-all">Local SEO Services</a>
              <a href="<?php echo esc_url(home_url('/services/google-business-profile-optimization')); ?>" class="block px-4 py-2.5 text-sm rounded-xl text-muted hover:text-white hover:bg-white/5 transition-all">Google Business Profile</a>
              <a href="<?php echo esc_url(home_url('/services/google-maps-ranking')); ?>" class="block px-4 py-2.5 text-sm rounded-xl text-muted hover:text-white hover:bg-white/5 transition-all">Google Maps Ranking</a>
              <a href="<?php echo esc_url(home_url('/services/citation-building')); ?>" class="block px-4 py-2.5 text-sm rounded-xl text-muted hover:text-white hover:bg-white/5 transition-all">Citation Building</a>
              <a href="<?php echo esc_url(home_url('/services/seo-audit')); ?>" class="block px-4 py-2.5 text-sm rounded-xl text-muted hover:text-white hover:bg-white/5 transition-all">SEO Audit</a>
              <a href="<?php echo esc_url(home_url('/services/technical-seo')); ?>" class="block px-4 py-2.5 text-sm rounded-xl text-muted hover:text-white hover:bg-white/5 transition-all">Technical SEO</a>
              <a href="<?php echo esc_url(home_url('/services/keyword-research')); ?>" class="block px-4 py-2.5 text-sm rounded-xl text-muted hover:text-white hover:bg-white/5 transition-all">Keyword Research</a>
              <a href="<?php echo esc_url(home_url('/services/on-page-seo')); ?>" class="block px-4 py-2.5 text-sm rounded-xl text-muted hover:text-white hover:bg-white/5 transition-all">On-Page SEO</a>
              <a href="<?php echo esc_url(home_url('/services/content-optimization')); ?>" class="block px-4 py-2.5 text-sm rounded-xl text-muted hover:text-white hover:bg-white/5 transition-all">Content Optimization</a>
            </div>
          </div>
        </div>

        <a href="<?php echo esc_url(home_url('/blog')); ?>" class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 <?php echo (is_home() || is_singular('post')) ? 'text-gold bg-gold/10' : 'text-muted hover:text-white hover:bg-white/5'; ?>">
          Blog
        </a>
        <a href="<?php echo esc_url(home_url('/contact')); ?>" class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 <?php echo is_page('contact') ? 'text-gold bg-gold/10' : 'text-muted hover:text-white hover:bg-white/5'; ?>">
          Contact
        </a>
      </nav>

      <!-- Desktop CTA -->
      <div class="hidden lg:flex items-center gap-4">
        <a href="<?php echo esc_url(home_url('/contact')); ?>" class="btn-primary text-sm px-6 py-3">
          Free SEO Audit
        </a>
      </div>

      <!-- Mobile Menu Button -->
      <button id="mobile-menu-toggle" type="button" class="lg:hidden p-2 rounded-xl text-muted hover:text-white hover:bg-white/5 transition-all" aria-label="Toggle navigation">
        <i id="menu-icon" data-lucide="menu" class="w-6 h-6"></i>
        <i id="close-icon" data-lucide="x" class="w-6 h-6 hidden"></i>
      </button>
    </div>
  </div>

  <!-- Mobile Menu Drawer -->
  <div id="mobile-menu" class="hidden lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 px-4 py-6 space-y-2">
    <a href="<?php echo esc_url(home_url('/')); ?>" class="block px-4 py-3 text-sm font-medium rounded-xl text-muted hover:text-white hover:bg-white/5">
      Home
    </a>
    <a href="<?php echo esc_url(home_url('/about')); ?>" class="block px-4 py-3 text-sm font-medium rounded-xl text-muted hover:text-white hover:bg-white/5">
      About
    </a>
    <div>
      <button id="mobile-services-btn" type="button" class="w-full flex items-center justify-between px-4 py-3 text-muted hover:text-white rounded-xl hover:bg-white/5 transition-all text-sm font-medium">
        <span>Services</span>
        <i id="mobile-services-chevron" data-lucide="chevron-down" class="w-4 h-4 transition-transform"></i>
      </button>
      <div id="mobile-services-submenu" class="hidden pl-4 mt-1 space-y-1 border-l border-white/10 ml-4">
        <a href="<?php echo esc_url(home_url('/services/local-seo-services-lahore')); ?>" class="block px-4 py-2 text-sm text-muted hover:text-gold">Local SEO Services</a>
        <a href="<?php echo esc_url(home_url('/services/google-business-profile-optimization')); ?>" class="block px-4 py-2 text-sm text-muted hover:text-gold">Google Business Profile</a>
        <a href="<?php echo esc_url(home_url('/services/google-maps-ranking')); ?>" class="block px-4 py-2 text-sm text-muted hover:text-gold">Google Maps Ranking</a>
        <a href="<?php echo esc_url(home_url('/services/citation-building')); ?>" class="block px-4 py-2 text-sm text-muted hover:text-gold">Citation Building</a>
        <a href="<?php echo esc_url(home_url('/services/seo-audit')); ?>" class="block px-4 py-2 text-sm text-muted hover:text-gold">SEO Audit</a>
        <a href="<?php echo esc_url(home_url('/services/technical-seo')); ?>" class="block px-4 py-2 text-sm text-muted hover:text-gold">Technical SEO</a>
        <a href="<?php echo esc_url(home_url('/services/keyword-research')); ?>" class="block px-4 py-2 text-sm text-muted hover:text-gold">Keyword Research</a>
        <a href="<?php echo esc_url(home_url('/services/on-page-seo')); ?>" class="block px-4 py-2 text-sm text-muted hover:text-gold">On-Page SEO</a>
        <a href="<?php echo esc_url(home_url('/services/content-optimization')); ?>" class="block px-4 py-2 text-sm text-muted hover:text-gold">Content Optimization</a>
      </div>
    </div>
    <a href="<?php echo esc_url(home_url('/blog')); ?>" class="block px-4 py-3 text-sm font-medium rounded-xl text-muted hover:text-white hover:bg-white/5">
      Blog
    </a>
    <a href="<?php echo esc_url(home_url('/contact')); ?>" class="block px-4 py-3 text-sm font-medium rounded-xl text-muted hover:text-white hover:bg-white/5">
      Contact
    </a>
    <div class="pt-4 border-t border-white/10">
      <a href="<?php echo esc_url(home_url('/contact')); ?>" class="btn-primary w-full justify-center text-sm py-3">
        Free SEO Audit
      </a>
    </div>
  </div>
</header>
<main class="min-h-screen">

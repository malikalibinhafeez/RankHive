<?php
/**
 * RankHive 404 Page Template
 */

get_header(); ?>

<section class="min-h-[80vh] flex items-center justify-center pt-32 pb-20 bg-[#0A0A0A] relative overflow-hidden">
  <div class="absolute inset-0 bg-gold/5 blur-[120px] pointer-events-none"></div>
  <div class="container-max text-center px-4 relative z-10">
    <div class="text-8xl sm:text-9xl font-bold font-display text-gold mb-4 opacity-80">
      404
    </div>
    <h1 class="heading-lg text-white mb-6">Page Not Found</h1>
    <p class="text-muted text-lg max-w-md mx-auto mb-10 leading-relaxed">
      Sorry, the page you are looking for doesn't exist or has been moved to a new URL.
    </p>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <a href="<?php echo esc_url(home_url('/')); ?>" class="btn-primary">
        Back to Homepage <i data-lucide="home" class="w-4 h-4 ml-1"></i>
      </a>
      <a href="<?php echo esc_url(home_url('/contact')); ?>" class="btn-secondary">
        Contact Support
      </a>
    </div>
  </div>
</section>

<?php get_footer(); ?>

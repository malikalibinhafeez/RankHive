<?php
/**
 * RankHive Single Service Template
 */

get_header(); ?>

<?php while (have_posts()): the_post(); ?>

<!-- Service Header -->
<section class="pt-32 pb-20 bg-[#0A0A0A] border-b border-white/5 relative overflow-hidden">
  <div class="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[120px] pointer-events-none"></div>
  <div class="container-max relative z-10 px-4 sm:px-6 lg:px-8">
    <div class="mb-8">
      <?php rankhive_breadcrumbs(); ?>
    </div>
    <div class="max-w-3xl">
      <span class="section-label mb-6 inline-flex">Local SEO Service</span>
      <h1 class="heading-xl text-white mb-6">
        <?php the_title(); ?>
      </h1>
      <p class="text-xl text-muted leading-relaxed">
        <?php echo get_the_excerpt(); ?>
      </p>
    </div>
  </div>
</section>

<!-- Service Content & Details -->
<section class="section-padding bg-[#0D0D0D]">
  <div class="container-max px-4 sm:px-6 lg:px-8">
    <div class="grid lg:grid-cols-3 gap-12">
      
      <!-- Main Content -->
      <div class="lg:col-span-2">
        <div class="glass-card p-8 md:p-12 mb-12">
          <h2 class="text-2xl md:text-3xl font-bold text-white mb-6 font-display">Overview</h2>
          <div class="prose-dark text-lg leading-relaxed">
            <?php the_content(); ?>
          </div>
        </div>

        <!-- 6 Benefits Grid -->
        <h3 class="text-2xl font-bold text-white mb-6 font-display">Key Benefits for Your Business</h3>
        <div class="grid sm:grid-cols-2 gap-6 mb-12">
          <div class="glass-card p-6">
            <div class="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold mb-4">
              <i data-lucide="trending-up" class="w-5 h-5"></i>
            </div>
            <h4 class="text-white font-bold text-base mb-2">Higher Search Visibility</h4>
            <p class="text-muted text-xs leading-relaxed">Rank at the top of Google search results for local queries across Lahore neighborhoods.</p>
          </div>
          <div class="glass-card p-6">
            <div class="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold mb-4">
              <i data-lucide="phone-call" class="w-5 h-5"></i>
            </div>
            <h4 class="text-white font-bold text-base mb-2">More Inbound Inquiries</h4>
            <p class="text-muted text-xs leading-relaxed">Turn high-intent local searchers into phone calls, walk-ins, and direct quote requests.</p>
          </div>
          <div class="glass-card p-6">
            <div class="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold mb-4">
              <i data-lucide="map-pin" class="w-5 h-5"></i>
            </div>
            <h4 class="text-white font-bold text-base mb-2">Google Maps Domination</h4>
            <p class="text-muted text-xs leading-relaxed">Capture the coveted Google Maps 3-Pack where over 70% of local clicks originate.</p>
          </div>
          <div class="glass-card p-6">
            <div class="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold mb-4">
              <i data-lucide="shield-check" class="w-5 h-5"></i>
            </div>
            <h4 class="text-white font-bold text-base mb-2">Brand Trust &amp; Authority</h4>
            <p class="text-muted text-xs leading-relaxed">Build unshakeable social proof with optimized reviews, business citations, and authority links.</p>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-8">
        <div class="glass-card p-8 border-gold/30 bg-[#141414] text-center sticky top-28">
          <div class="w-14 h-14 rounded-2xl bg-gold text-black flex items-center justify-center mx-auto mb-6 shadow-gold">
            <i data-lucide="zap" class="w-7 h-7 fill-black"></i>
          </div>
          <h3 class="text-xl font-bold text-white mb-3">Ready to Rank #1 in Lahore?</h3>
          <p class="text-muted text-sm leading-relaxed mb-6">
            Get a tailored proposal and free SEO audit from our Lahore specialists with zero obligation.
          </p>
          <a href="<?php echo esc_url(home_url('/contact')); ?>" class="btn-primary w-full justify-center mb-4">
            Request Free Audit <i data-lucide="arrow-right" class="w-4 h-4 ml-1"></i>
          </a>
          <a href="tel:<?php echo esc_attr(rankhive_get_phone()); ?>" class="text-xs text-muted hover:text-gold flex items-center justify-center gap-1.5 transition-colors">
            <i data-lucide="phone" class="w-3.5 h-3.5 text-gold"></i>
            Call <?php echo esc_html(rankhive_get_phone()); ?>
          </a>
        </div>
      </div>

    </div>
  </div>
</section>

<?php endwhile; ?>

<?php get_footer(); ?>

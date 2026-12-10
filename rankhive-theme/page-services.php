<?php
/**
 * Template Name: Services Page
 * RankHive Services Directory Template
 */

get_header(); ?>

<!-- Page Hero -->
<section class="pt-32 pb-20 bg-[#0A0A0A] border-b border-white/5 relative overflow-hidden">
  <div class="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[120px] pointer-events-none"></div>
  <div class="container-max relative z-10 px-4 sm:px-6 lg:px-8">
    <div class="mb-8">
      <?php rankhive_breadcrumbs(); ?>
    </div>
    <div class="max-w-3xl">
      <span class="section-label mb-6 inline-flex">Our Services</span>
      <h1 class="heading-xl text-white mb-6">
        Full-Spectrum <span class="gold-text">Local SEO Services</span> in Lahore
      </h1>
      <p class="text-xl text-muted leading-relaxed">
        We provide high-impact, revenue-focused local search optimization engineered to help Lahore businesses dominate Google Maps, drive qualified phone calls, and outrank established competitors.
      </p>
    </div>
  </div>
</section>

<!-- Services Grid -->
<section class="section-padding bg-[#0D0D0D]">
  <div class="container-max px-4 sm:px-6 lg:px-8">
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      <?php
      $services_data = array(
        array(
          'title' => 'Local SEO Services in Lahore',
          'slug'  => 'local-seo-services-lahore',
          'icon'  => 'map-pin',
          'tag'   => 'Most Popular',
          'desc'  => 'Comprehensive local search domination strategy tailored specifically for Lahore neighborhoods and Pakistani buying intent.',
        ),
        array(
          'title' => 'Google Business Profile Optimization',
          'slug'  => 'google-business-profile-optimization',
          'icon'  => 'building-2',
          'tag'   => '',
          'desc'  => 'Complete setup, category tuning, geo-tagged photo optimization, and review velocity strategies for top-3 Local Pack rankings.',
        ),
        array(
          'title' => 'Google Maps Ranking',
          'slug'  => 'google-maps-ranking',
          'icon'  => 'map',
          'tag'   => '',
          'desc'  => 'Hyper-local proximity optimization to make your business appear at the top of Google Maps across every area of Lahore.',
        ),
        array(
          'title' => 'Citation Building & Cleanup',
          'slug'  => 'citation-building',
          'icon'  => 'link',
          'tag'   => '',
          'desc'  => 'Build 100+ high-authority Pakistani and global business citations with 100% NAP (Name, Address, Phone) consistency.',
        ),
        array(
          'title' => 'Comprehensive SEO Audit',
          'slug'  => 'seo-audit',
          'icon'  => 'search',
          'tag'   => '',
          'desc'  => 'A forensic 200+ point technical, content, and backlink audit uncovering every obstacle preventing your site from ranking.',
        ),
        array(
          'title' => 'Technical SEO Optimization',
          'slug'  => 'technical-seo',
          'icon'  => 'settings',
          'tag'   => '',
          'desc'  => 'Core Web Vitals performance tuning, schema markup, crawl budget management, and mobile-first index readiness.',
        ),
        array(
          'title' => 'Local Keyword Research',
          'slug'  => 'keyword-research',
          'icon'  => 'target',
          'tag'   => '',
          'desc'  => 'Data-backed keyword mapping finding the highest commercial intent phrases Lahore customers search with daily.',
        ),
        array(
          'title' => 'On-Page SEO Optimization',
          'slug'  => 'on-page-seo',
          'icon'  => 'file-text',
          'tag'   => '',
          'desc'  => 'Precision on-page tuning of heading structures, meta descriptions, localized copy, and internal contextual links.',
        ),
        array(
          'title' => 'Content Optimization & Strategy',
          'slug'  => 'content-optimization',
          'icon'  => 'pen-tool',
          'tag'   => '',
          'desc'  => 'Turn underperforming pages into authoritative ranking powerhouses that satisfy search intent and turn readers into paying clients.',
        ),
      );

      foreach ($services_data as $srv): ?>
        <a href="<?php echo esc_url(home_url('/services/' . $srv['slug'])); ?>" class="service-card group relative flex flex-col justify-between">
          <?php if (!empty($srv['tag'])): ?>
            <div class="absolute -top-3 left-6">
              <span class="px-3 py-1 bg-gold text-black text-xs font-bold rounded-full">
                <?php echo esc_html($srv['tag']); ?>
              </span>
            </div>
          <?php endif; ?>
          <div>
            <div class="w-12 h-12 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
              <i data-lucide="<?php echo esc_attr($srv['icon']); ?>" class="w-6 h-6 text-gold"></i>
            </div>
            <h3 class="text-white font-bold text-xl mb-3 group-hover:text-gold transition-colors">
              <?php echo esc_html($srv['title']); ?>
            </h3>
            <p class="text-muted text-sm leading-relaxed mb-6">
              <?php echo esc_html($srv['desc']); ?>
            </p>
          </div>
          <div class="flex items-center gap-2 text-gold text-sm font-semibold pt-4 border-t border-white/5">
            Explore Service <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </div>
        </a>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- Final CTA -->
<section class="py-24 bg-[#0A0A0A] border-t border-white/5">
  <div class="container-max px-4 text-center">
    <h2 class="heading-lg text-white mb-6">Not Sure Which Service Your Business Needs?</h2>
    <p class="text-muted text-lg max-w-2xl mx-auto mb-10">Our specialists in Lahore will review your website and give you a free, tailored recommendations report.</p>
    <a href="<?php echo esc_url(home_url('/contact')); ?>" class="btn-primary text-base px-10 py-5">
      Get Free SEO Consultation <i data-lucide="arrow-right" class="w-5 h-5 ml-1"></i>
    </a>
  </div>
</section>

<?php get_footer(); ?>

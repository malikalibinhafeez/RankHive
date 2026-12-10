<?php
/**
 * RankHive Blog Archive / Posts Index Template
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
      <h1 class="heading-xl text-white mb-6">
        RankHive <span class="gold-text">SEO Blog</span>
      </h1>
      <p class="text-xl text-muted leading-relaxed">
        Actionable SEO strategies, Google Business Profile guides, and digital marketing insights to help your Lahore business dominate local search.
      </p>
    </div>
  </div>
</section>

<!-- Blog Posts Section -->
<section class="section-padding bg-[#0D0D0D]">
  <div class="container-max">
    
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      <?php
      if (have_posts()):
        while (have_posts()): the_post();
          $thumb = has_post_thumbnail() ? get_the_post_thumbnail_url(get_the_ID(), 'medium_large') : get_template_directory_uri() . '/assets/images/blog/software-house-lahore.jpg';
          $cats = get_the_category();
          $cat_name = !empty($cats) ? $cats[0]->name : 'Local SEO';
      ?>
          <a href="<?php the_permalink(); ?>" class="glass-card group flex flex-col h-full overflow-hidden hover:border-gold/30 hover:-translate-y-1 transition-all duration-300">
            <div class="relative h-52 bg-[#1A1A1A] overflow-hidden">
              <div class="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500" style="background-image: url('<?php echo esc_url($thumb); ?>');"></div>
              <div class="absolute top-4 left-4 z-20">
                <span class="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-full text-xs font-semibold text-gold"><?php echo esc_html($cat_name); ?></span>
              </div>
            </div>
            
            <div class="p-6 flex flex-col flex-grow">
              <div class="flex items-center gap-4 text-xs text-muted mb-4">
                <div class="flex items-center gap-1.5"><i data-lucide="user" class="w-3.5 h-3.5 text-gold"></i> <?php the_author(); ?></div>
                <div class="flex items-center gap-1.5"><i data-lucide="calendar" class="w-3.5 h-3.5 text-gold"></i> <?php echo get_the_date('M j, Y'); ?></div>
              </div>

              <h2 class="text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors leading-tight">
                <?php the_title(); ?>
              </h2>
              
              <p class="text-muted text-sm leading-relaxed mb-6 flex-grow">
                <?php echo wp_trim_words(get_the_excerpt(), 20); ?>
              </p>

              <div class="flex items-center gap-2 text-gold text-sm font-semibold mt-auto">
                Read Full Article <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </div>
            </div>
          </a>
      <?php
        endwhile;
      else:
        // Default RankHive articles if database is clean
        $default_articles = array(
          array('title' => 'Why RankHive is the Best Software House in Lahore for Local SEO', 'slug' => 'software-house-in-lahore', 'img' => 'software-house-lahore.jpg', 'cat' => 'Agency News', 'desc' => 'Discover why RankHive stands out as the premier software house in Lahore offering world-class local SEO services and digital marketing.'),
          array('title' => 'How Local SEO Helps Small Businesses in Lahore Compete with Giants', 'slug' => 'how-local-seo-helps-small-businesses', 'img' => 'local-seo-small-business.jpg', 'cat' => 'Local SEO', 'desc' => 'Small businesses in Lahore can easily outrank massive corporations on Google Maps with hyper-local optimization and citation building.'),
          array('title' => 'Google Business Profile Optimization: The Ultimate 2026 Guide', 'slug' => 'google-business-profile-optimization-guide', 'img' => 'gbp-optimization-guide.jpg', 'cat' => 'GBP', 'desc' => 'Master guide to claiming, verifying, optimizing, and ranking your Google Business Profile in the competitive Lahore local pack.'),
          array('title' => 'How to Rank on Google Maps in Lahore (Step-by-Step Blueprint)', 'slug' => 'how-to-rank-on-google-maps', 'img' => 'rank-google-maps-lahore.jpg', 'cat' => 'Maps', 'desc' => 'Proven blueprint to take your business into the coveted local 3-pack on Google Maps in Lahore.'),
          array('title' => 'Top Local SEO Strategies for Lahore Businesses in 2026', 'slug' => 'best-local-seo-strategies-lahore', 'img' => 'local-seo-strategies-lahore.jpg', 'cat' => 'Strategy', 'desc' => 'Actionable local search tactics designed specifically for Pakistani search behaviors, languages, and directory networks.'),
          array('title' => 'The Complete On-Page SEO Checklist for Local Websites', 'slug' => 'on-page-seo-checklist', 'img' => 'on-page-seo-checklist.jpg', 'cat' => 'On-Page', 'desc' => 'Essential on-page optimization checklist covering title tags, headings, schema markup, and internal linking for maximum ranking power.'),
        );

        foreach ($default_articles as $art):
          $img_url = get_template_directory_uri() . '/assets/images/blog/' . $art['img'];
      ?>
          <a href="<?php echo esc_url(home_url('/blog/' . $art['slug'])); ?>" class="glass-card group flex flex-col h-full overflow-hidden hover:border-gold/30 hover:-translate-y-1 transition-all duration-300">
            <div class="relative h-52 bg-[#1A1A1A] overflow-hidden">
              <div class="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500" style="background-image: url('<?php echo esc_url($img_url); ?>');"></div>
              <div class="absolute top-4 left-4 z-20">
                <span class="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-full text-xs font-semibold text-gold"><?php echo esc_html($art['cat']); ?></span>
              </div>
            </div>
            
            <div class="p-6 flex flex-col flex-grow">
              <div class="flex items-center gap-4 text-xs text-muted mb-4">
                <div class="flex items-center gap-1.5"><i data-lucide="user" class="w-3.5 h-3.5 text-gold"></i> Ahmed Raza</div>
                <div class="flex items-center gap-1.5"><i data-lucide="clock" class="w-3.5 h-3.5 text-gold"></i> 8 min read</div>
              </div>

              <h2 class="text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors leading-tight">
                <?php echo esc_html($art['title']); ?>
              </h2>
              
              <p class="text-muted text-sm leading-relaxed mb-6 flex-grow">
                <?php echo esc_html($art['desc']); ?>
              </p>

              <div class="flex items-center gap-2 text-gold text-sm font-semibold mt-auto">
                Read Full Article <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </div>
            </div>
          </a>
      <?php endforeach; endif; ?>
    </div>

    <!-- Pagination -->
    <div class="mt-16 flex justify-center">
      <?php
      the_posts_pagination(array(
        'prev_text' => '<i data-lucide="arrow-left" class="w-4 h-4"></i> Prev',
        'next_text' => 'Next <i data-lucide="arrow-right" class="w-4 h-4"></i>',
      ));
      ?>
    </div>
  </div>
</section>

<?php get_footer(); ?>

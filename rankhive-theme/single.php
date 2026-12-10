<?php
/**
 * RankHive Single Post Template
 */

get_header(); ?>

<?php while (have_posts()): the_post(); 
  $thumb = has_post_thumbnail() ? get_the_post_thumbnail_url(get_the_ID(), 'full') : get_template_directory_uri() . '/assets/images/blog/software-house-lahore.jpg';
  $cats = get_the_category();
  $cat_name = !empty($cats) ? $cats[0]->name : 'Local SEO';
?>

<!-- Article Header -->
<section class="pt-32 pb-12 bg-[#0A0A0A]">
  <div class="container-max max-w-4xl px-4 sm:px-6 lg:px-8">
    <div class="mb-8">
      <?php rankhive_breadcrumbs(); ?>
    </div>

    <div class="mb-6 flex flex-wrap items-center gap-4 text-sm text-muted">
      <span class="px-3 py-1 bg-gold/10 border border-gold/20 text-gold rounded-full font-semibold">
        <?php echo esc_html($cat_name); ?>
      </span>
      <div class="flex items-center gap-1.5">
        <i data-lucide="calendar" class="w-4 h-4 text-gold"></i>
        <span><?php echo get_the_date('M j, Y'); ?></span>
      </div>
      <div class="flex items-center gap-1.5">
        <i data-lucide="user" class="w-4 h-4 text-gold"></i>
        <span><?php the_author(); ?></span>
      </div>
      <div class="flex items-center gap-1.5">
        <i data-lucide="clock" class="w-4 h-4 text-gold"></i>
        <span>8 min read</span>
      </div>
    </div>

    <h1 class="heading-lg text-white mb-6">
      <?php the_title(); ?>
    </h1>

    <p class="text-xl text-muted leading-relaxed mb-8">
      <?php echo get_the_excerpt(); ?>
    </p>

    <!-- Featured Image -->
    <div class="relative aspect-video rounded-3xl overflow-hidden border border-white/10 mb-12 shadow-2xl bg-[#1A1A1A]">
      <img src="<?php echo esc_url($thumb); ?>" alt="<?php the_title_attribute(); ?>" class="w-full h-full object-cover">
    </div>
  </div>
</section>

<!-- Article Content -->
<section class="pb-24 bg-[#0A0A0A]">
  <div class="container-max max-w-4xl px-4 sm:px-6 lg:px-8">
    <div class="prose-dark text-lg leading-relaxed">
      <?php the_content(); ?>
    </div>

    <!-- Tags -->
    <?php
    $tags = get_the_tags();
    if ($tags):
    ?>
      <div class="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center gap-2">
        <span class="text-sm text-muted mr-2 flex items-center gap-1.5">
          <i data-lucide="tag" class="w-4 h-4 text-gold"></i> Tags:
        </span>
        <?php foreach ($tags as $tag): ?>
          <a href="<?php echo esc_url(get_tag_link($tag->term_id)); ?>" class="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-muted hover:text-white hover:border-gold/30 transition-all">
            <?php echo esc_html($tag->name); ?>
          </a>
        <?php endforeach; ?>
      </div>
    <?php endif; ?>

    <!-- Author Box -->
    <div class="mt-12 p-8 glass-card border border-white/10 rounded-2xl flex flex-col sm:flex-row items-center sm:items-start gap-6">
      <div class="w-16 h-16 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center shrink-0 text-gold font-bold text-xl">
        AR
      </div>
      <div>
        <h4 class="text-lg font-bold text-white mb-1">Written by <?php the_author(); ?></h4>
        <p class="text-xs text-gold mb-3">CEO &amp; Senior SEO Strategist at RankHive</p>
        <p class="text-muted text-sm leading-relaxed">
          Ahmed is a seasoned local SEO specialist and digital strategist in Lahore with over 5 years of experience helping local brands dominate Google search and Google Maps.
        </p>
      </div>
    </div>
  </div>
</section>

<?php endwhile; ?>

<!-- Related Articles / Latest Articles -->
<section class="section-padding bg-[#0D0D0D] border-t border-white/5">
  <div class="container-max px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between mb-12">
      <h3 class="text-2xl font-bold text-white font-display">
        Related <span class="gold-text">Articles</span>
      </h3>
      <a href="<?php echo esc_url(home_url('/blog')); ?>" class="btn-secondary text-sm">
        View All Blog Posts <i data-lucide="arrow-right" class="w-4 h-4 ml-1"></i>
      </a>
    </div>

    <div class="grid md:grid-cols-3 gap-8">
      <?php
      $related_query = new WP_Query(array(
        'posts_per_page' => 3,
        'post__not_in'   => array(get_the_ID()),
        'orderby'        => 'rand',
      ));

      if ($related_query->have_posts()):
        while ($related_query->have_posts()): $related_query->the_post();
          $r_thumb = has_post_thumbnail() ? get_the_post_thumbnail_url(get_the_ID(), 'medium_large') : get_template_directory_uri() . '/assets/images/blog/software-house-lahore.jpg';
      ?>
          <a href="<?php the_permalink(); ?>" class="glass-card group flex flex-col h-full overflow-hidden hover:border-gold/30 hover:-translate-y-1 transition-all">
            <div class="relative h-44 bg-[#1A1A1A] overflow-hidden">
              <div class="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-all" style="background-image: url('<?php echo esc_url($r_thumb); ?>');"></div>
            </div>
            <div class="p-6 flex flex-col flex-grow">
              <h4 class="text-lg font-bold text-white mb-2 group-hover:text-gold transition-colors"><?php the_title(); ?></h4>
              <p class="text-muted text-xs leading-relaxed mb-4"><?php echo wp_trim_words(get_the_excerpt(), 15); ?></p>
              <span class="text-gold text-xs font-semibold mt-auto flex items-center gap-1">Read Article <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></span>
            </div>
          </a>
      <?php
        endwhile;
        wp_reset_postdata();
      endif;
      ?>
    </div>
  </div>
</section>

<!-- Final CTA Strip -->
<section class="py-20 bg-[#0A0A0A] border-t border-white/5">
  <div class="container-max px-4 text-center">
    <h3 class="text-3xl font-bold font-display text-white mb-4">Want to rank higher on Google in Lahore?</h3>
    <p class="text-muted text-base max-w-xl mx-auto mb-8">Get a free, custom SEO audit from our Lahore specialists with actionable insights for your business.</p>
    <a href="<?php echo esc_url(home_url('/contact')); ?>" class="btn-primary">
      Request Free SEO Audit <i data-lucide="arrow-right" class="w-4 h-4 ml-1"></i>
    </a>
  </div>
</section>

<?php get_footer(); ?>

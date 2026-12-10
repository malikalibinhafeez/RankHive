<?php
/**
 * Main Index Fallback Template
 */

get_header(); ?>

<section class="pt-32 pb-20 bg-[#0A0A0A]">
  <div class="container-max px-4 sm:px-6 lg:px-8">
    <div class="mb-8">
      <?php rankhive_breadcrumbs(); ?>
    </div>
    <h1 class="heading-xl text-white mb-6">
      <?php single_post_title(); ?>
    </h1>
  </div>
</section>

<section class="section-padding bg-[#0D0D0D]">
  <div class="container-max">
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      <?php
      if (have_posts()):
        while (have_posts()): the_post();
      ?>
          <article id="post-<?php the_ID(); ?>" <?php post_class('glass-card p-6 flex flex-col justify-between'); ?>>
            <div>
              <h2 class="text-xl font-bold text-white mb-3">
                <a href="<?php the_permalink(); ?>" class="hover:text-gold transition-colors"><?php the_title(); ?></a>
              </h2>
              <div class="text-muted text-sm mb-4">
                <?php echo wp_trim_words(get_the_excerpt(), 25); ?>
              </div>
            </div>
            <a href="<?php the_permalink(); ?>" class="text-gold text-sm font-semibold flex items-center gap-1">
              Read More <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
          </article>
      <?php
        endwhile;
        the_posts_pagination();
      else:
      ?>
        <p class="text-muted">No content found.</p>
      <?php endif; ?>
    </div>
  </div>
</section>

<?php get_footer(); ?>

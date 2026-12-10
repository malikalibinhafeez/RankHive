<?php
/**
 * RankHive Default Page Template
 */

get_header(); ?>

<?php while (have_posts()): the_post(); ?>

<section class="pt-32 pb-20 bg-[#0A0A0A] border-b border-white/5 relative overflow-hidden">
  <div class="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[120px] pointer-events-none"></div>
  <div class="container-max relative z-10 px-4 sm:px-6 lg:px-8">
    <div class="mb-8">
      <?php rankhive_breadcrumbs(); ?>
    </div>
    <div class="max-w-3xl">
      <h1 class="heading-xl text-white mb-6">
        <?php the_title(); ?>
      </h1>
    </div>
  </div>
</section>

<section class="section-padding bg-[#0D0D0D]">
  <div class="container-max max-w-4xl px-4 sm:px-6 lg:px-8">
    <div class="glass-card p-8 md:p-12">
      <div class="prose-dark text-lg leading-relaxed">
        <?php the_content(); ?>
      </div>
    </div>
  </div>
</section>

<?php endwhile; ?>

<?php get_footer(); ?>

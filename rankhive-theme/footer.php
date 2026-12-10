<?php
/**
 * RankHive Footer Template
 */
?>
</main>

<footer class="bg-[#080808] border-t border-white/5">
  <!-- CTA Strip -->
  <div class="border-b border-white/5">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 class="text-2xl font-bold text-white font-display">
            Ready to Dominate Search in <span class="text-gold">Lahore</span>?
          </h3>
          <p class="text-muted mt-1 text-sm">Get a free SEO audit from Pakistan's leading software house in Lahore.</p>
        </div>
        <a href="<?php echo esc_url(home_url('/contact')); ?>" class="btn-primary shrink-0">
          Get Free SEO Audit <i data-lucide="arrow-right" class="w-4 h-4 ml-1"></i>
        </a>
      </div>
    </div>
  </div>

  <!-- Main Footer Links Grid -->
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
      
      <!-- Column 1: Brand Info -->
      <div class="lg:col-span-1">
        <a href="<?php echo esc_url(home_url('/')); ?>" class="flex items-center gap-3 mb-6">
          <div class="w-10 h-10 bg-gold rounded-xl flex items-center justify-center shadow-gold">
            <i data-lucide="zap" class="w-6 h-6 text-black fill-black"></i>
          </div>
          <div>
            <span class="text-xl font-bold text-white font-display">
              Rank<span class="text-gold">Hive</span>
            </span>
            <p class="text-xs text-muted -mt-0.5">Software House in Lahore</p>
          </div>
        </a>
        <p class="text-muted text-sm leading-relaxed mb-6">
          RankHive is the leading software house in Lahore offering expert Local SEO Services in Lahore,
          Google Business Profile optimization, and digital marketing solutions that deliver measurable results.
        </p>
        <div class="space-y-3">
          <div class="flex items-start gap-3">
            <i data-lucide="map-pin" class="w-4 h-4 text-gold mt-1 shrink-0"></i>
            <span class="text-muted text-sm"><?php echo esc_html(rankhive_get_address()); ?></span>
          </div>
          <div class="flex items-center gap-3">
            <i data-lucide="phone" class="w-4 h-4 text-gold shrink-0"></i>
            <a href="tel:<?php echo esc_attr(rankhive_get_phone()); ?>" class="text-muted text-sm hover:text-gold transition-colors">
              <?php echo esc_html(rankhive_get_phone()); ?>
            </a>
          </div>
          <div class="flex items-center gap-3">
            <i data-lucide="mail" class="w-4 h-4 text-gold shrink-0"></i>
            <a href="mailto:<?php echo esc_attr(rankhive_get_email()); ?>" class="text-muted text-sm hover:text-gold transition-colors">
              <?php echo esc_html(rankhive_get_email()); ?>
            </a>
          </div>
        </div>
      </div>

      <!-- Column 2: Quick Links -->
      <div>
        <h4 class="text-white font-semibold text-sm uppercase tracking-wider mb-6">Quick Links</h4>
        <ul class="space-y-3 text-sm text-muted">
          <li><a href="<?php echo esc_url(home_url('/')); ?>" class="hover:text-gold transition-colors">Home</a></li>
          <li><a href="<?php echo esc_url(home_url('/about')); ?>" class="hover:text-gold transition-colors">About Us</a></li>
          <li><a href="<?php echo esc_url(home_url('/services')); ?>" class="hover:text-gold transition-colors">Services</a></li>
          <li><a href="<?php echo esc_url(home_url('/blog')); ?>" class="hover:text-gold transition-colors">Blog</a></li>
          <li><a href="<?php echo esc_url(home_url('/contact')); ?>" class="hover:text-gold transition-colors">Contact</a></li>
          <li><a href="<?php echo esc_url(home_url('/privacy-policy')); ?>" class="hover:text-gold transition-colors">Privacy Policy</a></li>
          <li><a href="<?php echo esc_url(home_url('/terms-and-conditions')); ?>" class="hover:text-gold transition-colors">Terms & Conditions</a></li>
        </ul>
      </div>

      <!-- Column 3: Services -->
      <div>
        <h4 class="text-white font-semibold text-sm uppercase tracking-wider mb-6">Local SEO Services</h4>
        <ul class="space-y-3 text-sm text-muted">
          <li><a href="<?php echo esc_url(home_url('/services/local-seo-services-lahore')); ?>" class="hover:text-gold transition-colors">Local SEO Services in Lahore</a></li>
          <li><a href="<?php echo esc_url(home_url('/services/google-business-profile-optimization')); ?>" class="hover:text-gold transition-colors">Google Business Profile</a></li>
          <li><a href="<?php echo esc_url(home_url('/services/google-maps-ranking')); ?>" class="hover:text-gold transition-colors">Google Maps Ranking</a></li>
          <li><a href="<?php echo esc_url(home_url('/services/citation-building')); ?>" class="hover:text-gold transition-colors">Citation Building</a></li>
          <li><a href="<?php echo esc_url(home_url('/services/seo-audit')); ?>" class="hover:text-gold transition-colors">SEO Audit</a></li>
          <li><a href="<?php echo esc_url(home_url('/services/technical-seo')); ?>" class="hover:text-gold transition-colors">Technical SEO</a></li>
          <li><a href="<?php echo esc_url(home_url('/services/keyword-research')); ?>" class="hover:text-gold transition-colors">Keyword Research</a></li>
          <li><a href="<?php echo esc_url(home_url('/services/on-page-seo')); ?>" class="hover:text-gold transition-colors">On-Page SEO</a></li>
        </ul>
      </div>

      <!-- Column 4: Recent Articles -->
      <div>
        <h4 class="text-white font-semibold text-sm uppercase tracking-wider mb-6">Recent Articles</h4>
        <ul class="space-y-3 text-sm text-muted">
          <li><a href="<?php echo esc_url(home_url('/blog/software-house-in-lahore')); ?>" class="hover:text-gold transition-colors">Software House in Lahore Guide</a></li>
          <li><a href="<?php echo esc_url(home_url('/blog/how-local-seo-helps-small-businesses')); ?>" class="hover:text-gold transition-colors">How Local SEO Helps Small Businesses</a></li>
          <li><a href="<?php echo esc_url(home_url('/blog/google-business-profile-optimization-guide')); ?>" class="hover:text-gold transition-colors">Google Business Profile Guide</a></li>
          <li><a href="<?php echo esc_url(home_url('/blog/how-to-rank-on-google-maps')); ?>" class="hover:text-gold transition-colors">How to Rank on Google Maps</a></li>
          <li><a href="<?php echo esc_url(home_url('/blog/best-local-seo-strategies-lahore')); ?>" class="hover:text-gold transition-colors">Best Local SEO Strategies Lahore</a></li>
        </ul>
      </div>

    </div>
  </div>

  <!-- Bottom Copyright & Social -->
  <div class="border-t border-white/5 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p class="text-muted text-sm">
        &copy; <?php echo date('Y'); ?> RankHive. All rights reserved. Software House in Lahore.
      </p>
      <div class="flex items-center gap-4">
        <a href="https://facebook.com/rankhive" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-gold hover:border-gold/30 transition-all" aria-label="Facebook">
          <i data-lucide="facebook" class="w-4 h-4"></i>
        </a>
        <a href="https://twitter.com/rankhive" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-gold hover:border-gold/30 transition-all" aria-label="Twitter">
          <i data-lucide="twitter" class="w-4 h-4"></i>
        </a>
        <a href="https://linkedin.com/company/rankhive" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-gold hover:border-gold/30 transition-all" aria-label="LinkedIn">
          <i data-lucide="linkedin" class="w-4 h-4"></i>
        </a>
        <a href="https://instagram.com/rankhive" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-gold hover:border-gold/30 transition-all" aria-label="Instagram">
          <i data-lucide="instagram" class="w-4 h-4"></i>
        </a>
        <a href="https://youtube.com/@rankhive" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-gold hover:border-gold/30 transition-all" aria-label="YouTube">
          <i data-lucide="youtube" class="w-4 h-4"></i>
        </a>
      </div>
    </div>
  </div>
</footer>

<?php wp_footer(); ?>
</body>
</html>

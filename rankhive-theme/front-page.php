<?php
/**
 * Template Name: Front Page
 * RankHive Homepage Template
 */

get_header(); ?>

<!-- 1. Hero Section -->
<section id="hero" class="relative min-h-screen flex items-center overflow-hidden" style="background: radial-gradient(ellipse at 50% 0%, rgba(244,180,0,0.08) 0%, #0A0A0A 60%);">
  <!-- Particle Canvas -->
  <canvas id="hero-canvas" class="absolute inset-0 w-full h-full pointer-events-none opacity-60"></canvas>

  <!-- Grid overlay -->
  <div class="absolute inset-0 opacity-5 pointer-events-none" style="background-image: linear-gradient(rgba(244,180,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(244,180,0,0.3) 1px, transparent 1px); background-size: 60px 60px;"></div>

  <!-- Glow orbs -->
  <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
  <div class="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gold/5 rounded-full blur-[80px] pointer-events-none"></div>

  <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full z-10">
    <div class="max-w-4xl mx-auto text-center">
      
      <!-- Top Badge -->
      <div class="flex items-center justify-center gap-2 mb-8">
        <span class="section-label">
          🏆 #1 Software House in Lahore
        </span>
      </div>

      <!-- Main Headline -->
      <h1 class="heading-xl text-white mb-6">
        Leading <span class="gold-text">Software House</span> <br class="hidden sm:block" />in Lahore
      </h1>

      <p class="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
        RankHive delivers expert <strong class="text-white">Local SEO Services in Lahore</strong> that drive real customers,
        rank your business on Google Maps, and grow your revenue — measurably and sustainably.
      </p>

      <!-- CTAs -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
        <a href="<?php echo esc_url(home_url('/contact')); ?>" class="btn-primary text-base px-8 py-4 animate-pulse-gold w-full sm:w-auto">
          Get Free SEO Audit <i data-lucide="arrow-right" class="w-5 h-5 ml-1"></i>
        </a>
        <a href="<?php echo esc_url(home_url('/services')); ?>" class="btn-secondary text-base px-8 py-4 w-full sm:w-auto">
          Explore Services
        </a>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto mb-12">
        <div class="text-center">
          <div class="stat-number mb-1">200+</div>
          <div class="text-muted text-xs sm:text-sm">Businesses Ranked</div>
        </div>
        <div class="text-center">
          <div class="stat-number mb-1">340%</div>
          <div class="text-muted text-xs sm:text-sm">Avg. Traffic Growth</div>
        </div>
        <div class="text-center">
          <div class="stat-number mb-1">5+</div>
          <div class="text-muted text-xs sm:text-sm">Years Experience</div>
        </div>
        <div class="text-center">
          <div class="stat-number mb-1">98%</div>
          <div class="text-muted text-xs sm:text-sm">Client Retention</div>
        </div>
      </div>

      <!-- Trust Badges -->
      <div class="flex flex-wrap items-center justify-center gap-4">
        <div class="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-muted">
          <i data-lucide="star" class="w-4 h-4 text-gold"></i>
          <span>5-Star Rated Agency</span>
        </div>
        <div class="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-muted">
          <i data-lucide="map-pin" class="w-4 h-4 text-gold"></i>
          <span>Based in Lahore, Pakistan</span>
        </div>
        <div class="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-muted">
          <i data-lucide="trending-up" class="w-4 h-4 text-gold"></i>
          <span>Proven ROI Results</span>
        </div>
        <div class="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-muted">
          <i data-lucide="shield" class="w-4 h-4 text-gold"></i>
          <span>White-Hat SEO Only</span>
        </div>
      </div>

    </div>
  </div>

  <div class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none"></div>
</section>

<!-- 2. Trust Section -->
<section class="section-padding border-y border-white/5 bg-[#0D0D0D]">
  <div class="container-max">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
      <div class="glass-card p-6 text-center hover:border-gold/20 transition-all duration-300 hover:-translate-y-1">
        <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 mb-4 text-blue-400">
          <i data-lucide="users" class="w-6 h-6"></i>
        </div>
        <div class="text-3xl font-bold font-display text-white mb-1">200+</div>
        <div class="text-muted text-sm">Happy Clients Across Lahore</div>
      </div>
      <div class="glass-card p-6 text-center hover:border-gold/20 transition-all duration-300 hover:-translate-y-1">
        <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 mb-4 text-gold">
          <i data-lucide="award" class="w-6 h-6"></i>
        </div>
        <div class="text-3xl font-bold font-display text-white mb-1">#1</div>
        <div class="text-muted text-sm">Rated SEO Agency in Lahore</div>
      </div>
      <div class="glass-card p-6 text-center hover:border-gold/20 transition-all duration-300 hover:-translate-y-1">
        <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 mb-4 text-green-400">
          <i data-lucide="globe" class="w-6 h-6"></i>
        </div>
        <div class="text-3xl font-bold font-display text-white mb-1">50+</div>
        <div class="text-muted text-sm">Google Maps Top-3 Rankings</div>
      </div>
      <div class="glass-card p-6 text-center hover:border-gold/20 transition-all duration-300 hover:-translate-y-1">
        <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 mb-4 text-purple-400">
          <i data-lucide="thumbs-up" class="w-6 h-6"></i>
        </div>
        <div class="text-3xl font-bold font-display text-white mb-1">98%</div>
        <div class="text-muted text-sm">Client Satisfaction Rate</div>
      </div>
    </div>

    <!-- Client Industries -->
    <div class="text-center">
      <p class="text-muted text-sm uppercase tracking-widest mb-8">Trusted by businesses across all industries in Lahore</p>
      <div class="flex flex-wrap justify-center gap-3">
        <?php 
        $industries = array('Restaurant Chain', 'Law Firm', 'Real Estate Agency', 'Medical Clinic', 'Retail Store', 'IT Company', 'Dental Practice', 'Travel Agency');
        foreach ($industries as $ind): ?>
          <span class="px-5 py-2.5 bg-white/5 border border-white/10 rounded-full text-sm text-muted hover:text-white hover:border-gold/30 transition-all">
            <?php echo esc_html($ind); ?>
          </span>
        <?php endforeach; ?>
      </div>
    </div>
  </div>
</section>

<!-- 3. Why Choose Us -->
<section id="why-us" class="section-padding">
  <div class="container-max">
    <div class="grid lg:grid-cols-2 gap-16 items-start">
      <div>
        <span class="section-label mb-6 inline-flex">Why Choose RankHive</span>
        <h2 class="heading-lg text-white mb-6">
          The SEO Agency in Lahore <span class="gold-text">That Actually Delivers</span>
        </h2>
        <p class="text-muted text-lg leading-relaxed mb-8">
          There are many agencies claiming to offer <strong class="text-white">Local SEO Services in Lahore</strong>. What sets RankHive apart is a proven track record, deep local expertise, and an obsessive commitment to your measurable growth.
        </p>
        <div class="space-y-3 mb-8">
          <?php 
          $achievements = array(
            '200+ Lahore businesses ranked on Google',
            '50+ Google Maps top-3 positions secured',
            'Average 340% organic traffic increase',
            '98% client retention rate over 5 years',
            'Certified Google Business Profile experts',
            'White-hat SEO — zero penalty risk',
          );
          foreach ($achievements as $ach): ?>
            <div class="flex items-center gap-3">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-gold shrink-0"></i>
              <span class="text-muted text-sm"><?php echo esc_html($ach); ?></span>
            </div>
          <?php endforeach; ?>
        </div>
        <a href="<?php echo esc_url(home_url('/about')); ?>" class="btn-secondary inline-flex">
          Our Full Story <i data-lucide="arrow-right" class="w-4 h-4 ml-1"></i>
        </a>
      </div>

      <!-- 6 Reason Cards -->
      <div class="grid sm:grid-cols-2 gap-4">
        <div class="glass-card p-6 hover:border-gold/30 hover:shadow-gold hover:-translate-y-1 transition-all duration-300">
          <div class="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
            <i data-lucide="target" class="w-5 h-5 text-gold"></i>
          </div>
          <h3 class="text-white font-semibold text-sm mb-2">Local Market Expertise</h3>
          <p class="text-muted text-xs leading-relaxed">As a software house in Lahore, we understand the local market deeply — which directories matter and which keywords convert.</p>
        </div>
        <div class="glass-card p-6 hover:border-gold/30 hover:shadow-gold hover:-translate-y-1 transition-all duration-300">
          <div class="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
            <i data-lucide="bar-chart-3" class="w-5 h-5 text-gold"></i>
          </div>
          <h3 class="text-white font-semibold text-sm mb-2">Data-Driven Strategies</h3>
          <p class="text-muted text-xs leading-relaxed">Every decision is backed by analytics. From keyword mapping to link acquisition, our SEO strategies rely on data — not guesswork.</p>
        </div>
        <div class="glass-card p-6 hover:border-gold/30 hover:shadow-gold hover:-translate-y-1 transition-all duration-300">
          <div class="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
            <i data-lucide="clock" class="w-5 h-5 text-gold"></i>
          </div>
          <h3 class="text-white font-semibold text-sm mb-2">Transparent Monthly Reporting</h3>
          <p class="text-muted text-xs leading-relaxed">No black boxes. Detailed monthly reports showing rankings, traffic, leads, and ROI in plain, transparent language.</p>
        </div>
        <div class="glass-card p-6 hover:border-gold/30 hover:shadow-gold hover:-translate-y-1 transition-all duration-300">
          <div class="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
            <i data-lucide="lightbulb" class="w-5 h-5 text-gold"></i>
          </div>
          <h3 class="text-white font-semibold text-sm mb-2">Full-Service Capabilities</h3>
          <p class="text-muted text-xs leading-relaxed">As a full software house, we handle SEO, development, content, and design — all under one unified roof.</p>
        </div>
        <div class="glass-card p-6 hover:border-gold/30 hover:shadow-gold hover:-translate-y-1 transition-all duration-300">
          <div class="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
            <i data-lucide="heart-handshake" class="w-5 h-5 text-gold"></i>
          </div>
          <h3 class="text-white font-semibold text-sm mb-2">Dedicated Account Manager</h3>
          <p class="text-muted text-xs leading-relaxed">You get a dedicated SEO strategist as your primary point of contact who knows your business and niche inside out.</p>
        </div>
        <div class="glass-card p-6 hover:border-gold/30 hover:shadow-gold hover:-translate-y-1 transition-all duration-300">
          <div class="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
            <i data-lucide="line-chart" class="w-5 h-5 text-gold"></i>
          </div>
          <h3 class="text-white font-semibold text-sm mb-2">Guaranteed Results</h3>
          <p class="text-muted text-xs leading-relaxed">We set clear KPIs. If we don't deliver measurable gains in the agreed timeframe, we work at no extra charge until we do.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 4. Our Process -->
<section id="process" class="section-padding bg-[#0D0D0D]">
  <div class="container-max">
    <div class="text-center mb-16">
      <span class="section-label mb-6 inline-flex">Our Process</span>
      <h2 className="heading-lg text-white mb-4">
        How We Rank Your Business on <span class="gold-text">Google</span>
      </h2>
      <p class="text-muted text-lg max-w-2xl mx-auto">
        A proven 6-step systematic workflow that has delivered top Google rankings for 200+ businesses across Lahore.
      </p>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div class="glass-card p-8 relative overflow-hidden group hover:border-gold/30 transition-all">
        <div class="text-4xl font-bold font-display text-white/10 group-hover:text-gold/20 transition-colors mb-4">01</div>
        <h3 class="text-white font-bold text-lg mb-3">Free SEO Audit</h3>
        <p class="text-muted text-sm leading-relaxed">Comprehensive audit of your website, Google Business Profile, and local competitors to identify every quick win.</p>
      </div>
      <div class="glass-card p-8 relative overflow-hidden group hover:border-gold/30 transition-all">
        <div class="text-4xl font-bold font-display text-white/10 group-hover:text-gold/20 transition-colors mb-4">02</div>
        <h3 class="text-white font-bold text-lg mb-3">Custom Strategy</h3>
        <p class="text-muted text-sm leading-relaxed">Tailored roadmap focusing on high-intent local search queries, geo-targeted landing pages, and authority building.</p>
      </div>
      <div class="glass-card p-8 relative overflow-hidden group hover:border-gold/30 transition-all">
        <div class="text-4xl font-bold font-display text-white/10 group-hover:text-gold/20 transition-colors mb-4">03</div>
        <h3 class="text-white font-bold text-lg mb-3">Technical & On-Page SEO</h3>
        <p class="text-muted text-sm leading-relaxed">Fixing Core Web Vitals, site architecture, schema markup, title tags, and localized content optimization.</p>
      </div>
      <div class="glass-card p-8 relative overflow-hidden group hover:border-gold/30 transition-all">
        <div class="text-4xl font-bold font-display text-white/10 group-hover:text-gold/20 transition-colors mb-4">04</div>
        <h3 class="text-white font-bold text-lg mb-3">Authority & Citations</h3>
        <p class="text-muted text-sm leading-relaxed">Building 100+ local directory citations, Pakistani business listings, and earning high-quality backlinks.</p>
      </div>
      <div class="glass-card p-8 relative overflow-hidden group hover:border-gold/30 transition-all">
        <div class="text-4xl font-bold font-display text-white/10 group-hover:text-gold/20 transition-colors mb-4">05</div>
        <h3 class="text-white font-bold text-lg mb-3">Monthly ROI Reporting</h3>
        <p class="text-muted text-sm leading-relaxed">Detailed transparent reporting on keyword positions, map impressions, call volume, and lead conversions.</p>
      </div>
      <div class="glass-card p-8 relative overflow-hidden group hover:border-gold/30 transition-all">
        <div class="text-4xl font-bold font-display text-white/10 group-hover:text-gold/20 transition-colors mb-4">06</div>
        <h3 class="text-white font-bold text-lg mb-3">Continuous Optimization</h3>
        <p class="text-muted text-sm leading-relaxed">Constant iteration and algorithm adaptation to defend and grow your top-3 rankings over the long haul.</p>
      </div>
    </div>
  </div>
</section>

<!-- 5. Services Section -->
<section id="services" class="section-padding">
  <div class="container-max">
    <div class="text-center mb-16">
      <span class="section-label mb-6 inline-flex">Our Services</span>
      <h2 class="heading-lg text-white mb-4">
        Comprehensive <span class="gold-text">Local SEO Services</span><br />in Lahore
      </h2>
      <p class="text-muted text-lg max-w-2xl mx-auto">
        Everything your Lahore business needs to dominate local search — from Google Maps ranking to technical SEO and content optimization.
      </p>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
      <?php
      $services_list = array(
        array('title' => 'Local SEO Services in Lahore', 'slug' => 'local-seo-services-lahore', 'icon' => 'map-pin', 'tag' => 'Most Popular', 'desc' => 'Dominate local search results and attract more customers from Lahore with proven local SEO strategies.'),
        array('title' => 'Google Business Profile Optimization', 'slug' => 'google-business-profile-optimization', 'icon' => 'building-2', 'tag' => '', 'desc' => 'Maximize visibility in Google Maps and the local 3-pack with expert GBP setup, optimization, and posts.'),
        array('title' => 'Google Maps Ranking', 'slug' => 'google-maps-ranking', 'icon' => 'map', 'tag' => '', 'desc' => 'Achieve top rankings in Google Maps and capture high-intent local mobile searches in Lahore.'),
        array('title' => 'Citation Building', 'slug' => 'citation-building', 'icon' => 'link', 'tag' => '', 'desc' => 'Build an authoritative citation network across 100+ local directories with 100% NAP consistency.'),
        array('title' => 'SEO Audit', 'slug' => 'seo-audit', 'icon' => 'search', 'tag' => '', 'desc' => 'Comprehensive 200+ factor manual audit with an actionable roadmap to fix all underlying ranking issues.'),
        array('title' => 'Technical SEO', 'slug' => 'technical-seo', 'icon' => 'settings', 'tag' => '', 'desc' => 'Fix Core Web Vitals, crawlability, canonicals, rich snippets schema, and mobile page speed.'),
        array('title' => 'Keyword Research', 'slug' => 'keyword-research', 'icon' => 'target', 'tag' => '', 'desc' => 'Uncover the highest-converting local queries Lahore buyers use when looking for your services.'),
        array('title' => 'On-Page SEO', 'slug' => 'on-page-seo', 'icon' => 'file-text', 'tag' => '', 'desc' => 'Optimize every title, heading, image tag, and internal link structure for maximum organic relevance.'),
        array('title' => 'Content Optimization', 'slug' => 'content-optimization', 'icon' => 'pen-tool', 'tag' => '', 'desc' => 'Transform your website content into authoritative, ranking assets that convert visitors into paying clients.'),
      );

      foreach ($services_list as $srv): ?>
        <a href="<?php echo esc_url(home_url('/services/' . $srv['slug'])); ?>" class="service-card group relative">
          <?php if (!empty($srv['tag'])): ?>
            <div class="absolute -top-3 left-6">
              <span class="px-3 py-1 bg-gold text-black text-xs font-bold rounded-full">
                <?php echo esc_html($srv['tag']); ?>
              </span>
            </div>
          <?php endif; ?>
          <div class="w-12 h-12 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors">
            <i data-lucide="<?php echo esc_attr($srv['icon']); ?>" class="w-6 h-6 text-gold"></i>
          </div>
          <h3 class="text-white font-bold text-lg mb-3 group-hover:text-gold transition-colors">
            <?php echo esc_html($srv['title']); ?>
          </h3>
          <p class="text-muted text-sm leading-relaxed mb-4"><?php echo esc_html($srv['desc']); ?></p>
          <div class="flex items-center gap-2 text-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-all">
            Learn More <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </div>
        </a>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- 6. Case Studies -->
<section id="case-studies" class="section-padding bg-[#0D0D0D]">
  <div class="container-max">
    <div class="text-center mb-16">
      <span class="section-label mb-6 inline-flex">Case Studies</span>
      <h2 class="heading-lg text-white mb-4">
        Real Results for Real <span class="gold-text">Lahore Businesses</span>
      </h2>
      <p class="text-muted text-lg max-w-2xl mx-auto">
        Here are three verified case studies demonstrating how we helped local Lahore companies claim market leadership.
      </p>
    </div>

    <div class="grid lg:grid-cols-3 gap-8">
      <!-- Case 1 -->
      <div class="glass-card p-8 border border-white/10 hover:border-gold/30 transition-all hover:-translate-y-1">
        <div class="flex items-center justify-between mb-4">
          <span class="text-xs font-bold uppercase tracking-wider text-gold">Law Firm &bull; Gulberg, Lahore</span>
          <span class="text-xs px-2.5 py-1 bg-blue-500/20 text-blue-400 rounded-full font-semibold">+312% Growth</span>
        </div>
        <h3 class="text-xl font-bold text-white mb-3">Dominating Legal Search in Lahore</h3>
        <p class="text-muted text-sm mb-6">Went from unranked to #1 position for "lawyer in Lahore" in 4 months. Organic consultation requests jumped from 3 to 47 monthly calls.</p>
        <div class="space-y-2 border-t border-white/10 pt-4 text-xs text-muted">
          <div class="flex justify-between"><span>Google Maps:</span> <strong class="text-white">#1 Local Pack</strong></div>
          <div class="flex justify-between"><span>Monthly Calls:</span> <strong class="text-white">47 Calls / mo</strong></div>
          <div class="flex justify-between"><span>Timeline:</span> <strong class="text-white">4 Months</strong></div>
        </div>
      </div>

      <!-- Case 2 -->
      <div class="glass-card p-8 border border-white/10 hover:border-gold/30 transition-all hover:-translate-y-1">
        <div class="flex items-center justify-between mb-4">
          <span class="text-xs font-bold uppercase tracking-wider text-gold">Dental Clinic &bull; DHA Phase 5</span>
          <span class="text-xs px-2.5 py-1 bg-green-500/20 text-green-400 rounded-full font-semibold">+425% Revenue</span>
        </div>
        <h3 class="text-xl font-bold text-white mb-3">Booking Out Clinic Appointments</h3>
        <p class="text-muted text-sm mb-6">Secured #2 spot on Maps for "dentist in DHA Lahore". New patient bookings increased from 8 to 34 per month with 67 five-star reviews.</p>
        <div class="space-y-2 border-t border-white/10 pt-4 text-xs text-muted">
          <div class="flex justify-between"><span>Google Maps:</span> <strong class="text-white">#2 Local 3-Pack</strong></div>
          <div class="flex justify-between"><span>Appointments:</span> <strong class="text-white">34 Monthly</strong></div>
          <div class="flex justify-between"><span>Timeline:</span> <strong class="text-white">6 Months</strong></div>
        </div>
      </div>

      <!-- Case 3 -->
      <div class="glass-card p-8 border border-white/10 hover:border-gold/30 transition-all hover:-translate-y-1">
        <div class="flex items-center justify-between mb-4">
          <span class="text-xs font-bold uppercase tracking-wider text-gold">Restaurant Chain &bull; Model Town</span>
          <span class="text-xs px-2.5 py-1 bg-gold/20 text-gold rounded-full font-semibold">+522% Directions</span>
        </div>
        <h3 class="text-xl font-bold text-white mb-3">Packing Tables Every Weekend</h3>
        <p class="text-muted text-sm mb-6">Ranked #1 for local dining searches. Direction requests surged from 45 to 280/month, resulting in full weekend reservations and waiting lines.</p>
        <div class="space-y-2 border-t border-white/10 pt-4 text-xs text-muted">
          <div class="flex justify-between"><span>Maps Position:</span> <strong class="text-white">#1 Local Pack</strong></div>
          <div class="flex justify-between"><span>Direction Requests:</span> <strong class="text-white">280 / mo</strong></div>
          <div class="flex justify-between"><span>Timeline:</span> <strong class="text-white">3 Months</strong></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 7. Testimonials -->
<section id="testimonials" class="section-padding">
  <div class="container-max">
    <div class="text-center mb-16">
      <span class="section-label mb-6 inline-flex">Client Reviews</span>
      <h2 class="heading-lg text-white mb-4">
        What Our Clients Say About <span class="gold-text">RankHive</span>
      </h2>
      <p class="text-muted text-lg max-w-2xl mx-auto">
        Genuine feedback from business owners across Lahore who experienced real, measurable growth.
      </p>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      <?php
      $testimonials = array(
        array('name' => 'Dr. Kamran Mirza', 'role' => 'Mirza Dental Clinic, DHA Phase 5', 'metric' => '+425% Revenue', 'text' => 'RankHive transformed our clinic online. Within 4 months, we reached #2 for "dentist in DHA Lahore". We now have 34 appointments booking from Google alone.'),
        array('name' => 'Advocate Sana Sheikh', 'role' => 'Sheikh & Associates, Gulberg', 'metric' => '#1 on Google Maps', 'text' => 'I was skeptical about SEO, but RankHive was totally transparent. They set realistic expectations and then exceeded them. We are now the top-ranked law firm in Lahore.'),
        array('name' => 'Rashid Hussain', 'role' => 'Lahore Kitchen Restaurant, Model Town', 'metric' => 'Fully Booked Weekends', 'text' => 'We were open 8 years but invisible on Google Maps. RankHive changed that in 3 months. Now our weekends are completely packed with a waitlist.'),
        array('name' => 'Amna Farooq', 'role' => 'Creative Hub Designs, Johar Town', 'metric' => 'Page 1 Rankings', 'text' => 'As a design firm in Lahore, we needed to stand out. RankHive\'s technical SEO and content pushed us straight onto page 1. The monthly reports are unmatched.'),
        array('name' => 'Tariq Mahmood', 'role' => 'Premier Real Estate, Bahria Town', 'metric' => '20+ Leads / mo', 'text' => 'Real estate in Lahore is tough. RankHive\'s Local SEO gave us the unfair advantage. We rank for 15+ high-intent keywords and get over 20 qualified buyers monthly.'),
        array('name' => 'Faiza Aslam', 'role' => 'The Beauty Bar, Defence Lahore', 'metric' => '3x More Calls', 'text' => 'RankHive helped us rank #1 for "beauty salon in Defence Lahore". Our call volume tripled and we had to hire 3 more stylists. Absolutely worth every rupee.'),
      );

      foreach ($testimonials as $t): ?>
        <div class="glass-card p-8 flex flex-col justify-between hover:border-gold/30 transition-all hover:-translate-y-1">
          <div>
            <div class="flex items-center gap-1 mb-4 text-gold">
              <i data-lucide="star" class="w-4 h-4 fill-current"></i>
              <i data-lucide="star" class="w-4 h-4 fill-current"></i>
              <i data-lucide="star" class="w-4 h-4 fill-current"></i>
              <i data-lucide="star" class="w-4 h-4 fill-current"></i>
              <i data-lucide="star" class="w-4 h-4 fill-current"></i>
            </div>
            <p class="text-muted text-sm leading-relaxed mb-6 italic">"<?php echo esc_html($t['text']); ?>"</p>
          </div>
          <div class="border-t border-white/10 pt-4 flex items-center justify-between">
            <div>
              <h4 class="text-white font-bold text-sm"><?php echo esc_html($t['name']); ?></h4>
              <p class="text-muted text-xs"><?php echo esc_html($t['role']); ?></p>
            </div>
            <span class="text-xs px-2.5 py-1 bg-gold/10 text-gold rounded-full font-semibold"><?php echo esc_html($t['metric']); ?></span>
          </div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- 8. Pricing Preview -->
<section id="pricing" class="section-padding bg-[#0D0D0D]">
  <div class="container-max">
    <div class="text-center mb-16">
      <span class="section-label mb-6 inline-flex">Pricing Plans</span>
      <h2 class="heading-lg text-white mb-4">
        Transparent Pricing for <span class="gold-text">Measurable Results</span>
      </h2>
      <p class="text-muted text-lg max-w-2xl mx-auto">
        No hidden charges. No long-term lock-ins. Month-to-month contracts focused on delivering maximum ROI for your business in Lahore.
      </p>
    </div>

    <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      <!-- Starter -->
      <div class="glass-card p-8 border border-white/10 hover:border-white/30 flex flex-col justify-between transition-all">
        <div>
          <h3 class="text-xl font-bold text-white mb-2">Starter SEO</h3>
          <p class="text-muted text-xs mb-6">Ideal for small local shops and single-location service businesses in Lahore.</p>
          <div class="text-3xl font-bold text-white font-display mb-1">PKR 45,000<span class="text-muted text-xs font-normal"> / month</span></div>
          <div class="space-y-3 mt-6 text-sm text-muted">
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Google Business Profile Setup</div>
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> 10 Target Local Keywords</div>
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> On-Page SEO (Up to 5 Pages)</div>
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Citation Building (20 Directories)</div>
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Monthly Performance Report</div>
          </div>
        </div>
        <a href="<?php echo esc_url(home_url('/contact')); ?>" class="btn-secondary w-full justify-center mt-8 text-sm">Choose Starter</a>
      </div>

      <!-- Growth (Popular) -->
      <div class="glass-card p-8 border-gold shadow-gold-lg scale-105 z-10 flex flex-col justify-between relative bg-[#141414]">
        <div class="absolute -top-4 left-0 right-0 flex justify-center">
          <span class="bg-gold text-black text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Most Popular</span>
        </div>
        <div>
          <h3 class="text-xl font-bold text-white mb-2">Growth SEO</h3>
          <p class="text-muted text-xs mb-6">Comprehensive strategy to outrank competitors in Google 3-Pack and organic search.</p>
          <div class="text-3xl font-bold text-gold font-display mb-1">PKR 85,000<span class="text-muted text-xs font-normal"> / month</span></div>
          <div class="space-y-3 mt-6 text-sm text-muted">
            <div class="flex items-center gap-2 text-white"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Advanced GBP 3-Pack Optimization</div>
            <div class="flex items-center gap-2 text-white"><i data-lucide="check" class="w-4 h-4 text-gold"></i> 30 High-Intent Keyword Targets</div>
            <div class="flex items-center gap-2 text-white"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Full On-Page SEO (Up to 15 Pages)</div>
            <div class="flex items-center gap-2 text-white"><i data-lucide="check" class="w-4 h-4 text-gold"></i> 50+ Local Authority Citations</div>
            <div class="flex items-center gap-2 text-white"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Technical SEO Audit & Bug Fixes</div>
            <div class="flex items-center gap-2 text-white"><i data-lucide="check" class="w-4 h-4 text-gold"></i> 2 Monthly SEO Blog Articles</div>
            <div class="flex items-center gap-2 text-white"><i data-lucide="check" class="w-4 h-4 text-gold"></i> 3 High-Authority Local Backlinks/mo</div>
          </div>
        </div>
        <a href="<?php echo esc_url(home_url('/contact')); ?>" class="btn-primary w-full justify-center mt-8 text-sm">Choose Growth</a>
      </div>

      <!-- Enterprise -->
      <div class="glass-card p-8 border border-white/10 hover:border-white/30 flex flex-col justify-between transition-all">
        <div>
          <h3 class="text-xl font-bold text-white mb-2">Enterprise Local</h3>
          <p class="text-muted text-xs mb-6">Aggressive multi-location SEO domination for highly competitive sectors.</p>
          <div class="text-3xl font-bold text-white font-display mb-1">Custom</div>
          <div class="space-y-3 mt-6 text-sm text-muted">
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Multi-Location GBP Management</div>
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Unlimited Keyword Targeting</div>
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Full Site Architecture Rebuild</div>
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Aggressive Citation & PR Outreach</div>
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Dedicated Senior Account Lead</div>
          </div>
        </div>
        <a href="<?php echo esc_url(home_url('/contact')); ?>" class="btn-secondary w-full justify-center mt-8 text-sm">Contact Us</a>
      </div>
    </div>
  </div>
</section>

<!-- 9. FAQ Section -->
<section id="faq" class="section-padding">
  <div class="container-max">
    <div class="text-center mb-16">
      <span class="section-label mb-6 inline-flex">FAQs</span>
      <h2 class="heading-lg text-white mb-4">
        Frequently Asked <span class="gold-text">Questions</span>
      </h2>
      <p class="text-muted text-lg max-w-2xl mx-auto">
        Everything you need to know about our Local SEO Services and how we rank businesses in Lahore.
      </p>
    </div>

    <div class="max-w-3xl mx-auto space-y-4">
      <?php
      $faqs = array(
        array('q' => 'How long does Local SEO take to show results in Lahore?', 'a' => 'While every business and niche is unique, our clients typically see tangible ranking improvements on Google Maps within 60 to 90 days. For extremely competitive niches, reaching the top 3 positions takes 4 to 6 months.'),
        array('q' => 'Do I really need a Software House in Lahore for SEO?', 'a' => 'Yes! Local SEO requires deep localized context, knowledge of Pakistani directories, competitor tactics, and Lahore search intent. We understand the local market like no foreign or generic agency can.'),
        array('q' => 'What makes your SEO services different from other agencies?', 'a' => 'Three things: Absolute transparency with monthly video walkthroughs, exclusivity (we never take your direct competitor in the same area), and a pure focus on revenue-generating leads rather than vanity rankings.'),
        array('q' => 'Do you guarantee #1 rankings on Google?', 'a' => 'No honest agency can guarantee a #1 ranking because Google\'s algorithms belong to Google. However, our proven white-hat systems have consistently placed over 200 Lahore businesses in the top 3, reflected in our 98% retention rate.'),
        array('q' => 'Are there any long-term contracts?', 'a' => 'No. All our SEO packages are strictly month-to-month. If you are not satisfied, you can cancel anytime with 30 days notice. We earn your business every month with results.'),
        array('q' => 'What is included in the free SEO Audit?', 'a' => 'Our free audit is a comprehensive manual review of your website\'s technical health, Google Business Profile score, directory citation errors, and competitor gap analysis.'),
      );

      foreach ($faqs as $i => $faq): ?>
        <div class="faq-item glass-card overflow-hidden transition-all duration-300 <?php echo $i === 0 ? 'border-gold/40 shadow-lg' : 'border-white/10'; ?>">
          <button type="button" class="faq-question w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer">
            <span class="font-semibold pr-8 <?php echo $i === 0 ? 'text-gold' : 'text-white'; ?>"><?php echo esc_html($faq['q']); ?></span>
            <div class="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
              <i data-lucide="chevron-down" class="faq-icon w-4 h-4 text-gold transition-transform duration-300 <?php echo $i === 0 ? 'rotate-180' : ''; ?>"></i>
            </div>
          </button>
          <div class="faq-answer px-6 pb-6 text-muted text-sm leading-relaxed border-t border-white/5 pt-4 <?php echo $i === 0 ? '' : 'hidden'; ?>">
            <?php echo esc_html($faq['a']); ?>
          </div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- 10. Latest Blogs -->
<section id="blog-preview" class="section-padding bg-[#0D0D0D]">
  <div class="container-max">
    <div class="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
      <div>
        <span class="section-label mb-4 inline-flex">SEO Insights</span>
        <h2 class="heading-lg text-white">
          Latest from the <span class="gold-text">Blog</span>
        </h2>
      </div>
      <a href="<?php echo esc_url(home_url('/blog')); ?>" class="btn-secondary shrink-0">
        View All Articles <i data-lucide="arrow-right" class="w-4 h-4 ml-1"></i>
      </a>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      <?php
      // Query recent posts or display default RankHive articles
      $recent_posts = new WP_Query(array('posts_per_page' => 3, 'post_status' => 'publish'));
      if ($recent_posts->have_posts()):
        while ($recent_posts->have_posts()): $recent_posts->the_post();
          $thumb = has_post_thumbnail() ? get_the_post_thumbnail_url(get_the_ID(), 'medium_large') : get_template_directory_uri() . '/assets/images/blog/software-house-lahore.jpg';
          $cats = get_the_category();
          $cat_name = !empty($cats) ? $cats[0]->name : 'SEO';
      ?>
          <a href="<?php the_permalink(); ?>" class="glass-card group flex flex-col h-full overflow-hidden hover:border-gold/30 hover:-translate-y-1 transition-all duration-300">
            <div class="relative h-48 bg-[#1A1A1A] overflow-hidden">
              <div class="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500" style="background-image: url('<?php echo esc_url($thumb); ?>');"></div>
              <div class="absolute top-4 left-4 z-20">
                <span class="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-full text-xs font-semibold text-gold"><?php echo esc_html($cat_name); ?></span>
              </div>
            </div>
            <div class="p-6 flex flex-col flex-grow">
              <div class="flex items-center gap-4 text-xs text-muted mb-4">
                <div class="flex items-center gap-1.5"><i data-lucide="user" class="w-3.5 h-3.5 text-gold"></i> <?php the_author(); ?></div>
                <div class="flex items-center gap-1.5"><i data-lucide="calendar" class="w-3.5 h-3.5 text-gold"></i> <?php echo get_the_date('M j, Y'); ?></div>
              </div>
              <h3 class="text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors leading-tight"><?php the_title(); ?></h3>
              <p class="text-muted text-sm leading-relaxed mb-6 flex-grow"><?php echo wp_trim_words(get_the_excerpt(), 18); ?></p>
              <div class="flex items-center gap-2 text-gold text-sm font-semibold mt-auto">
                Read Full Article <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </div>
            </div>
          </a>
      <?php
        endwhile;
        wp_reset_postdata();
      else:
        // Default RankHive articles if no WP posts exist yet
        $default_posts = array(
          array('title' => 'Why RankHive is the Best Software House in Lahore for Local SEO', 'slug' => 'software-house-in-lahore', 'img' => 'software-house-lahore.jpg', 'cat' => 'Agency News', 'desc' => 'Discover why RankHive stands out as the premier software house in Lahore offering world-class local SEO services.'),
          array('title' => 'How Local SEO Helps Small Businesses in Lahore Compete with Giants', 'slug' => 'how-local-seo-helps-small-businesses', 'img' => 'local-seo-small-business.jpg', 'cat' => 'Local SEO', 'desc' => 'Small businesses in Lahore can easily outrank massive corporations on Google Maps with smart hyper-local strategies.'),
          array('title' => 'Complete Google Business Profile Optimization Guide 2026', 'slug' => 'google-business-profile-optimization-guide', 'img' => 'gbp-optimization-guide.jpg', 'cat' => 'GBP', 'desc' => 'Step-by-step master guide to claiming, verifying, and optimizing your Google Business Profile for maximum local phone calls.'),
        );
        foreach ($default_posts as $dp):
          $img_url = get_template_directory_uri() . '/assets/images/blog/' . $dp['img'];
      ?>
          <a href="<?php echo esc_url(home_url('/blog/' . $dp['slug'])); ?>" class="glass-card group flex flex-col h-full overflow-hidden hover:border-gold/30 hover:-translate-y-1 transition-all duration-300">
            <div class="relative h-48 bg-[#1A1A1A] overflow-hidden">
              <div class="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500" style="background-image: url('<?php echo esc_url($img_url); ?>');"></div>
              <div class="absolute top-4 left-4 z-20">
                <span class="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-full text-xs font-semibold text-gold"><?php echo esc_html($dp['cat']); ?></span>
              </div>
            </div>
            <div class="p-6 flex flex-col flex-grow">
              <div class="flex items-center gap-4 text-xs text-muted mb-4">
                <div class="flex items-center gap-1.5"><i data-lucide="user" class="w-3.5 h-3.5 text-gold"></i> Ahmed Raza</div>
                <div class="flex items-center gap-1.5"><i data-lucide="clock" class="w-3.5 h-3.5 text-gold"></i> 8 min read</div>
              </div>
              <h3 class="text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors leading-tight"><?php echo esc_html($dp['title']); ?></h3>
              <p class="text-muted text-sm leading-relaxed mb-6 flex-grow"><?php echo esc_html($dp['desc']); ?></p>
              <div class="flex items-center gap-2 text-gold text-sm font-semibold mt-auto">
                Read Full Article <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </div>
            </div>
          </a>
      <?php endforeach; endif; ?>
    </div>
  </div>
</section>

<!-- 11. Final CTA -->
<section class="relative py-24 overflow-hidden border-t border-white/5">
  <div class="absolute inset-0 bg-[#0A0A0A]"></div>
  <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/10 rounded-full blur-[120px] pointer-events-none"></div>
  
  <div class="relative container-max z-10">
    <div class="max-w-4xl mx-auto text-center glass-card p-12 md:p-16 border-gold/20 shadow-gold-lg">
      <h2 class="font-display text-4xl md:text-5xl font-bold text-white mb-6">
        Stop Losing Customers to Your <span class="gold-text">Competitors</span>
      </h2>
      <p class="text-muted text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
        Every day your Lahore business isn't ranking on Google Maps, you're handing revenue to your competitors. Partner with the #1 software house in Lahore and take back your market share.
      </p>
      
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        <a href="<?php echo esc_url(home_url('/contact')); ?>" class="btn-primary w-full sm:w-auto px-10 py-5 text-lg">
          Get Your Free SEO Audit <i data-lucide="arrow-right" class="w-5 h-5 ml-1"></i>
        </a>
        <a href="tel:<?php echo esc_attr(rankhive_get_phone()); ?>" class="btn-secondary w-full sm:w-auto px-8 py-5">
          <i data-lucide="phone" class="w-5 h-5 mr-1"></i>
          Call <?php echo esc_html(rankhive_get_phone()); ?>
        </a>
      </div>
      
      <div class="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
        <div class="flex items-center gap-2">
          <i data-lucide="shield-check" class="w-4 h-4 text-gold"></i>
          <span>No Long-Term Contracts</span>
        </div>
        <div class="flex items-center gap-2">
          <i data-lucide="shield-check" class="w-4 h-4 text-gold"></i>
          <span>Exclusivity Guarantee</span>
        </div>
        <div class="flex items-center gap-2">
          <i data-lucide="shield-check" class="w-4 h-4 text-gold"></i>
          <span>Proven White-Hat Strategies</span>
        </div>
      </div>
    </div>
  </div>
</section>

<?php get_footer(); ?>

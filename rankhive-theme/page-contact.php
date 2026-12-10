<?php
/**
 * Template Name: Contact Page
 * RankHive Contact Template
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
        Let's Grow Your <span class="gold-text">Business</span>
      </h1>
      <p class="text-xl text-muted leading-relaxed">
        Whether you need a free SEO audit, want to discuss a custom digital marketing strategy, or just have a question — our experts in Lahore are here to help.
      </p>
    </div>
  </div>
</section>

<!-- Contact Form & Info Grid -->
<section class="section-padding bg-[#0D0D0D]">
  <div class="container-max px-4 sm:px-6 lg:px-8">
    <div class="grid lg:grid-cols-2 gap-12 lg:gap-24">
      
      <!-- Contact Information -->
      <div>
        <h2 class="text-3xl font-bold text-white mb-8">Get In Touch</h2>
        
        <div class="space-y-8 mb-12">
          <!-- Office Address -->
          <div class="flex gap-4">
            <div class="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
              <i data-lucide="map-pin" class="w-6 h-6 text-gold"></i>
            </div>
            <div>
              <h3 class="text-lg font-bold text-white mb-1">Our Office</h3>
              <p class="text-muted leading-relaxed">
                <?php echo esc_html(rankhive_get_address()); ?>
              </p>
            </div>
          </div>

          <!-- Phone -->
          <div class="flex gap-4">
            <div class="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
              <i data-lucide="phone" class="w-6 h-6 text-gold"></i>
            </div>
            <div>
              <h3 class="text-lg font-bold text-white mb-1">Phone</h3>
              <p class="text-muted leading-relaxed">
                <a href="tel:<?php echo esc_attr(rankhive_get_phone()); ?>" class="hover:text-gold transition-colors">
                  <?php echo esc_html(rankhive_get_phone()); ?>
                </a>
              </p>
            </div>
          </div>

          <!-- Email -->
          <div class="flex gap-4">
            <div class="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
              <i data-lucide="mail" class="w-6 h-6 text-gold"></i>
            </div>
            <div>
              <h3 class="text-lg font-bold text-white mb-1">Email</h3>
              <p class="text-muted leading-relaxed">
                <a href="mailto:<?php echo esc_attr(rankhive_get_email()); ?>" class="hover:text-gold transition-colors">
                  <?php echo esc_html(rankhive_get_email()); ?>
                </a>
              </p>
            </div>
          </div>

          <!-- Business Hours -->
          <div class="flex gap-4">
            <div class="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
              <i data-lucide="clock" class="w-6 h-6 text-gold"></i>
            </div>
            <div>
              <h3 class="text-lg font-bold text-white mb-1">Business Hours</h3>
              <p class="text-muted leading-relaxed">
                Monday – Friday: 9:00 AM – 6:00 PM PKT<br />
                Saturday: 10:00 AM – 3:00 PM PKT<br />
                Sunday: Closed
              </p>
            </div>
          </div>
        </div>

        <!-- Trust Badges -->
        <div class="p-6 glass-card border border-white/10 rounded-2xl">
          <h4 class="text-white font-semibold text-sm mb-3">Why Contact RankHive?</h4>
          <div class="space-y-2 text-xs text-muted">
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> 100% Free manual audit with zero sales pressure</div>
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Direct response from our senior strategist within 24 hours</div>
            <div class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-gold"></i> Complete competitor and keyword gap breakdown</div>
          </div>
        </div>
      </div>

      <!-- Contact Form -->
      <div>
        <!-- Success Card -->
        <div id="contact-form-success" class="hidden glass-card p-12 text-center h-full flex flex-col justify-center items-center border-gold/30">
          <div class="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-6">
            <i data-lucide="check-circle-2" class="w-10 h-10 text-green-400"></i>
          </div>
          <h3 class="text-2xl font-bold text-white mb-4">Message Sent Successfully!</h3>
          <p class="text-muted leading-relaxed max-w-sm mb-6">
            Thank you for reaching out to RankHive. One of our Lahore SEO specialists will review your details and contact you within <strong class="text-white">24 hours</strong>.
          </p>
          <a href="<?php echo esc_url(home_url('/')); ?>" class="text-sm text-gold hover:text-gold/80 underline underline-offset-4">Return to Homepage</a>
        </div>

        <!-- Form Element -->
        <form id="rankhive-contact-form" class="glass-card p-8 md:p-10 space-y-6">
          <h3 class="text-2xl font-bold text-white mb-6">Request Your Free Audit</h3>

          <div id="contact-form-error" class="hidden p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm"></div>

          <div class="grid sm:grid-cols-2 gap-6">
            <div class="space-y-2">
              <label for="firstName" class="text-sm font-medium text-muted">First Name *</label>
              <input id="firstName" name="firstName" required class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all" placeholder="Ali">
            </div>
            <div class="space-y-2">
              <label for="lastName" class="text-sm font-medium text-muted">Last Name *</label>
              <input id="lastName" name="lastName" required class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all" placeholder="Khan">
            </div>
          </div>

          <div class="space-y-2">
            <label for="email" class="text-sm font-medium text-muted">Email Address *</label>
            <input id="email" name="email" type="email" required class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all" placeholder="ali@company.com">
          </div>

          <div class="space-y-2">
            <label for="phone" class="text-sm font-medium text-muted">Phone Number</label>
            <input id="phone" name="phone" type="tel" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all" placeholder="+92 300 1234567">
          </div>

          <div class="space-y-2">
            <label for="website" class="text-sm font-medium text-muted">Website URL</label>
            <input id="website" name="website" type="url" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all" placeholder="https://www.yourwebsite.com">
          </div>

          <div class="space-y-2">
            <label for="message" class="text-sm font-medium text-muted">How can we help? *</label>
            <textarea id="message" name="message" required rows="4" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all resize-none" placeholder="Tell us about your business goals and current SEO challenges..."></textarea>
          </div>

          <button id="contact-submit-btn" type="submit" class="btn-primary w-full justify-center py-4 cursor-pointer">
            Get Free SEO Audit <i data-lucide="send" class="w-4 h-4 ml-2"></i>
          </button>

          <p class="text-xs text-center text-muted/60 mt-4">
            Your information is completely confidential. We never share your data.
          </p>
        </form>
      </div>

    </div>
  </div>
</section>

<?php get_footer(); ?>

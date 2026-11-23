<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import DaySection from './components/DaySection.vue'
import ServicesBento from './components/ServicesBento.vue'
import BeforeAfter from './components/BeforeAfter.vue'
import AboutSection from './components/AboutSection.vue'
import QuoteBanner from './components/QuoteBanner.vue'
import ProcessSteps from './components/ProcessSteps.vue'
import TestimonialsSection from './components/TestimonialsSection.vue'
import WorkTogether from './components/WorkTogether.vue'
import FaqSection from './components/FaqSection.vue'
import ContactSection from './components/ContactSection.vue'
import StatementPause from './components/StatementPause.vue'
</script>

<template>
  <SiteHeader />
  <main>
    <HeroSection />
    <StatementPause
      lead="You started your business to do the work you love —"
      accent="not to answer emails at midnight."
      tone="blush"
    />
    <DaySection />
    <ServicesBento />
    <BeforeAfter />
    <AboutSection />
    <QuoteBanner />
    <ProcessSteps />
    <TestimonialsSection />
    <StatementPause
      lead="Your time is the most valuable thing you have."
      accent="Spend it where it matters."
    />
    <WorkTogether />
    <FaqSection />
    <ContactSection />
  </main>
</template>

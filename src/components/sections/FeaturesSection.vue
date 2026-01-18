<template>
  <section class="features-section section">
    <div class="container">
      <span class="section-badge">
        <Award :size="16" />
        Mengapa Memilih Kami
      </span>
      <h2 class="section-title">Keunggulan <span class="gradient-text">Mutiara Hearing</span></h2>
      <p class="section-subtitle">
        Komitmen kami adalah memberikan solusi pendengaran terbaik dengan layanan profesional 
        yang mengutamakan kenyamanan dan kepuasan Anda
      </p>

      <div class="features-grid">
        <div v-for="(feature, index) in features" :key="index" class="feature-card">
          <div class="feature-icon" :style="{ animationDelay: `${index * 0.1}s` }">
            <component :is="feature.icon" :size="28" />
          </div>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Home, Award, ShieldCheck, Headphones } from 'lucide-vue-next'

const features = [
  {
    icon: Home,
    title: 'Layanan Home Visit',
    description: 'Tim profesional kami siap datang ke rumah Anda di seluruh area Jabodetabek untuk konsultasi dan fitting alat bantu dengar.'
  },
  {
    icon: Award,
    title: 'Produk Premium Original',
    description: 'Kami hanya menyediakan alat bantu dengar berkualitas tinggi dengan garansi resmi dari manufacturer terpercaya.'
  },
  {
    icon: Headphones,
    title: 'Konsultasi Profesional',
    description: 'Dapatkan asesmen pendengaran menyeluruh dan rekomendasi produk yang tepat sesuai kebutuhan spesifik Anda.'
  },
  {
    icon: ShieldCheck,
    title: 'Layanan Purna Jual',
    description: 'Dukungan after-sales komprehensif termasuk penyesuaian, perawatan, dan perbaikan untuk kenyamanan jangka panjang.'
  }
]
</script>

<style scoped>
.features-section {
  position: relative;
  background: linear-gradient(180deg, var(--neutral-50) 0%, white 30%);
  overflow: hidden;
}

.section-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-2) var(--spacing-4);
  background: linear-gradient(135deg, var(--primary-50), var(--accent-50));
  color: var(--primary-600);
  font-size: var(--font-size-sm);
  font-weight: var(--font-semibold);
  border-radius: var(--radius-full);
  margin-bottom: var(--spacing-4);
}

.container {
  text-align: center;
}

.section-subtitle {
  max-width: 650px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-6);
  margin-top: var(--spacing-12);
}

.feature-card {
  background: linear-gradient(135deg, var(--neutral-50), white);
  padding: var(--spacing-8);
  border-radius: var(--radius-2xl);
  text-align: center;
  border: 1px solid var(--neutral-100);
  transition: all var(--transition-base);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
  border-color: var(--primary-100);
}

.feature-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  background: linear-gradient(135deg, var(--primary-500), var(--accent-500));
  color: white;
  border-radius: 24px;
  margin-bottom: var(--spacing-6);
  animation: float 4s ease-in-out infinite;
}

.feature-card h3 {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-3);
  color: var(--neutral-800);
}

.feature-card p {
  color: var(--neutral-600);
  font-size: var(--font-size-sm);
  line-height: 1.7;
  margin: 0;
  flex: 1;
}

@media (max-width: 1024px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>

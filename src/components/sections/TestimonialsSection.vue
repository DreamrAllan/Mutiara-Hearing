<template>
  <section class="testimonials-section section">
    <!-- Decorative Elements -->
    <div class="testimonials-decorations">
      <div class="deco-circle circle-1"></div>
      <div class="deco-circle circle-2"></div>
      <svg class="deco-dots" width="100" height="100" viewBox="0 0 100 100" fill="none">
        <circle cx="10" cy="10" r="3" fill="rgba(139, 92, 246, 0.2)"/>
        <circle cx="35" cy="10" r="3" fill="rgba(139, 92, 246, 0.15)"/>
        <circle cx="60" cy="10" r="3" fill="rgba(139, 92, 246, 0.1)"/>
        <circle cx="10" cy="35" r="3" fill="rgba(139, 92, 246, 0.15)"/>
        <circle cx="35" cy="35" r="3" fill="rgba(139, 92, 246, 0.2)"/>
        <circle cx="60" cy="35" r="3" fill="rgba(139, 92, 246, 0.15)"/>
        <circle cx="10" cy="60" r="3" fill="rgba(139, 92, 246, 0.1)"/>
        <circle cx="35" cy="60" r="3" fill="rgba(139, 92, 246, 0.15)"/>
        <circle cx="60" cy="60" r="3" fill="rgba(139, 92, 246, 0.2)"/>
      </svg>
    </div>

    <div class="container">
      <span class="section-badge">
        <MessageSquare :size="16" />
        Testimoni Pelanggan
      </span>
      <h2 class="section-title">Apa Kata Mereka <span class="gradient-text">Tentang Kami</span></h2>
      <p class="section-subtitle">
        Kepuasan pelanggan adalah prioritas utama kami. Berikut pengalaman nyata 
        dari para pengguna alat bantu dengar Mutiara Hearing.
      </p>

      <div class="testimonials-grid grid grid-3">
        <div v-for="(testimonial, index) in testimonials" :key="index" class="testimonial-card">
          <div class="testimonial-rating">
            <Star v-for="n in 5" :key="n" :size="18" :fill="n <= testimonial.rating ? 'currentColor' : 'none'" />
          </div>
          <p class="testimonial-text">"{{ testimonial.text }}"</p>
          <div class="testimonial-author">
            <div class="author-avatar">
              {{ testimonial.name.charAt(0) }}
            </div>
            <div class="author-info">
              <strong>{{ testimonial.name }}</strong>
              <span>{{ testimonial.location }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Star, MessageSquare } from 'lucide-vue-next'

const testimonials = [
  {
    name: 'Bapak Hendra',
    location: 'Jakarta Selatan',
    text: 'Pelayanannya sangat profesional dan sabar menjelaskan. Alat bantu dengarnya nyaman dipakai dan suaranya jernih. Sangat merekomendasikan!',
    rating: 5
  },
  {
    name: 'Ibu Siti',
    location: 'Bekasi',
    text: 'Layanan home visit-nya sangat membantu karena ibu saya sudah lansia. Tim Mutiara Hearing ramah dan teliti dalam melakukan fitting.',
    rating: 5
  },
  {
    name: 'Bapak Agus',
    location: 'Depok',
    text: 'Sudah 2 tahun menggunakan alat dari Mutiara Hearing. Kualitasnya terjaga dan pelayanan after-sales-nya responsif. Terima kasih!',
    rating: 5
  }
]
</script>

<style scoped>
.testimonials-section {
  position: relative;
  background: linear-gradient(180deg, var(--neutral-50), white);
  overflow: hidden;
}

.testimonials-decorations {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.deco-circle {
  position: absolute;
  border-radius: 50%;
}

.circle-1 {
  width: 200px;
  height: 200px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.05));
  top: 10%;
  left: -50px;
  animation: float 8s ease-in-out infinite;
}

.circle-2 {
  width: 150px;
  height: 150px;
  background: linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(139, 92, 246, 0.05));
  bottom: 20%;
  right: -30px;
  animation: float 10s ease-in-out infinite reverse;
}

.deco-dots {
  position: absolute;
  top: 20%;
  right: 10%;
  opacity: 0.5;
}

.section-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-2) var(--spacing-4);
  background: white;
  color: var(--primary-600);
  font-size: var(--font-size-sm);
  font-weight: var(--font-semibold);
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-sm);
  margin-bottom: var(--spacing-4);
}

.container {
  text-align: center;
}

.testimonials-grid {
  margin-top: var(--spacing-12);
}

.testimonial-card {
  background: white;
  padding: var(--spacing-8);
  border-radius: var(--radius-2xl);
  text-align: left;
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
  border: 1px solid var(--neutral-100);
}

.testimonial-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
}

.testimonial-rating {
  display: flex;
  gap: var(--spacing-1);
  color: #fbbf24;
  margin-bottom: var(--spacing-4);
}

.testimonial-text {
  color: var(--neutral-700);
  line-height: 1.8;
  font-size: var(--font-size-base);
  margin-bottom: var(--spacing-6);
  font-style: italic;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding-top: var(--spacing-4);
  border-top: 1px solid var(--neutral-100);
}

.author-avatar {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, var(--primary-500), var(--accent-500));
  color: white;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-bold);
  font-size: var(--font-size-lg);
}

.author-info {
  display: flex;
  flex-direction: column;
}

.author-info strong {
  color: var(--neutral-800);
  font-size: var(--font-size-sm);
}

.author-info span {
  color: var(--neutral-500);
  font-size: var(--font-size-xs);
}

@media (max-width: 768px) {
  .deco-circle, .deco-dots {
    display: none;
  }
}
</style>

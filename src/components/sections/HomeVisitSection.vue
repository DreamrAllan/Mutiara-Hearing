<template>
  <section class="home-visit-section">
    <!-- Decorative Background -->
    <div class="section-decorations">
      <svg class="blob-bg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path fill="rgba(139, 92, 246, 0.05)" d="M47.5,-79.1C62.1,-71.5,74.8,-60.1,82.5,-45.8C90.2,-31.4,92.9,-14.2,91.1,2.2C89.3,18.6,82.9,34.2,73.3,47.7C63.8,61.2,51,72.5,36.2,79.3C21.4,86.1,4.6,88.4,-11.1,85.1C-26.8,81.8,-41.4,73,-54.2,62C-67,51,-78,37.8,-83.5,22.5C-89,7.2,-89,-10.2,-83.1,-24.8C-77.2,-39.4,-65.4,-51.2,-51.8,-59.2C-38.2,-67.2,-22.8,-71.4,-6.7,-62.6C9.4,-53.8,32.9,-86.7,47.5,-79.1Z" transform="translate(100 100)" />
      </svg>
      <div class="floating-dot dot-1"></div>
      <div class="floating-dot dot-2"></div>
      <div class="floating-dot dot-3"></div>
    </div>

    <div class="container">
      <div class="home-visit-grid">
        <div class="home-visit-content">
          <span class="section-badge">
            <Home :size="16" />
            Layanan Eksklusif
          </span>
          <h2>Layanan <span class="gradient-text">Home Visit</span> Profesional</h2>
          <p class="lead">
            Kami memahami bahwa tidak semua orang dapat dengan mudah mengunjungi outlet kami. 
            Oleh karena itu, kami menghadirkan layanan home visit untuk kenyamanan Anda.
          </p>

          <div class="process-steps">
            <div v-for="(step, index) in steps" :key="index" class="step-item">
              <div class="step-number">{{ index + 1 }}</div>
              <div class="step-content">
                <h4>{{ step.title }}</h4>
                <p>{{ step.description }}</p>
              </div>
            </div>
          </div>

          <div class="coverage-area">
            <h4><MapPin :size="18" /> Area Layanan</h4>
            <div class="coverage-tags">
              <span v-for="area in areas" :key="area" class="coverage-tag">{{ area }}</span>
            </div>
          </div>
        </div>

        <div class="home-visit-card">
          <div class="card-decoration">
            <svg viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.2)" stroke-width="2" fill="none"/>
              <circle cx="50" cy="50" r="30" stroke="rgba(255,255,255,0.15)" stroke-width="2" fill="none"/>
            </svg>
          </div>
          <div class="card-content">
            <div class="card-icon">
              <Calendar :size="32" />
            </div>
            <h3>Jadwalkan Kunjungan</h3>
            <p>Jadwal layanan home visit tersedia setiap <strong>Rabu & Jumat</strong>, pukul <strong>09:00 - 17:00 WIB</strong></p>
            <a 
              href="https://wa.me/6281380926774?text=Halo%20Mutiara%20Hearing%2C%20saya%20ingin%20booking%20layanan%20home%20visit%20untuk%20konsultasi%20dan%20demo%20alat%20bantu%20dengar" 
              target="_blank" 
              class="btn btn-whatsapp btn-lg"
            >
              <MessageCircle :size="20" />
              Booking Sekarang
            </a>
            <p class="card-note">
              *Gratis biaya kunjungan untuk area Jakarta
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Home, Calendar, MessageCircle, MapPin } from 'lucide-vue-next'

const steps = [
  {
    title: 'Hubungi Kami',
    description: 'Jadwalkan kunjungan melalui WhatsApp atau telepon'
  },
  {
    title: 'Konsultasi di Rumah',
    description: 'Tim kami akan datang untuk asesmen pendengaran'
  },
  {
    title: 'Demo & Fitting',
    description: 'Coba langsung berbagai pilihan alat bantu dengar'
  },
  {
    title: 'Pemasangan',
    description: 'Proses fitting dan penyesuaian untuk kenyamanan optimal'
  }
]

const areas = ['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi']
</script>

<style scoped>
.home-visit-section {
  position: relative;
  padding: var(--spacing-20) 0;
  background: linear-gradient(180deg, white, var(--neutral-50));
  overflow: hidden;
}

.section-decorations {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.blob-bg {
  position: absolute;
  width: 600px;
  height: 600px;
  left: -200px;
  top: 50%;
  transform: translateY(-50%);
}

.floating-dot {
  position: absolute;
  border-radius: 50%;
}

.dot-1 {
  width: 12px;
  height: 12px;
  background: var(--primary-300);
  top: 20%;
  right: 15%;
  animation: float 6s ease-in-out infinite;
}

.dot-2 {
  width: 8px;
  height: 8px;
  background: var(--accent-300);
  top: 60%;
  right: 10%;
  animation: float 8s ease-in-out infinite 1s;
}

.dot-3 {
  width: 16px;
  height: 16px;
  background: var(--primary-200);
  bottom: 30%;
  left: 5%;
  animation: float 7s ease-in-out infinite 2s;
}

.home-visit-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-12);
  align-items: center;
}

@media (min-width: 1024px) {
  .home-visit-grid {
    grid-template-columns: 1.2fr 1fr;
  }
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

.home-visit-content h2 {
  font-size: var(--font-size-3xl);
  margin-bottom: var(--spacing-4);
}

.lead {
  font-size: var(--font-size-lg);
  color: var(--neutral-600);
  line-height: 1.8;
  margin-bottom: var(--spacing-8);
}

.process-steps {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-8);
}

.step-item {
  display: flex;
  gap: var(--spacing-4);
  align-items: flex-start;
}

.step-number {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, var(--primary-500), var(--accent-500));
  color: white;
  font-weight: var(--font-bold);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.step-content h4 {
  font-size: var(--font-size-base);
  margin-bottom: var(--spacing-1);
  color: var(--neutral-800);
}

.step-content p {
  font-size: var(--font-size-sm);
  color: var(--neutral-600);
  margin: 0;
}

.coverage-area h4 {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  color: var(--neutral-700);
  margin-bottom: var(--spacing-3);
}

.coverage-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
}

.coverage-tag {
  padding: var(--spacing-2) var(--spacing-4);
  background: white;
  color: var(--primary-600);
  font-size: var(--font-size-sm);
  font-weight: var(--font-medium);
  border-radius: var(--radius-full);
  border: 1px solid var(--primary-200);
}

.home-visit-card {
  position: relative;
  background: linear-gradient(135deg, var(--primary-500), var(--primary-700), var(--accent-600));
  border-radius: var(--radius-3xl);
  padding: var(--spacing-10);
  overflow: hidden;
}

.card-decoration {
  position: absolute;
  top: -20px;
  right: -20px;
  width: 150px;
  height: 150px;
  opacity: 0.5;
}

.card-content {
  position: relative;
  z-index: 1;
  text-align: center;
}

.card-icon {
  width: 72px;
  height: 72px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: var(--radius-2xl);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin: 0 auto var(--spacing-6);
}

.card-content h3 {
  color: white;
  margin-bottom: var(--spacing-3);
}

.card-content > p {
  color: var(--primary-100);
  line-height: 1.7;
  margin-bottom: var(--spacing-6);
}

.card-note {
  color: rgba(255, 255, 255, 0.7);
  font-size: var(--font-size-sm);
  margin-top: var(--spacing-4);
  margin-bottom: 0;
}

@media (max-width: 768px) {
  .floating-dot {
    display: none;
  }

  .blob-bg {
    display: none;
  }
}
</style>

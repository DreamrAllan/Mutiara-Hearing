<template>
  <section class="hero">
    <!-- Decorative Elements -->
    <div class="hero-decorations">
      <!-- Blob shapes -->
      <svg class="decoration blob-1" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path fill="rgba(139, 92, 246, 0.15)" d="M47.5,-79.1C62.1,-71.5,74.8,-60.1,82.5,-45.8C90.2,-31.4,92.9,-14.2,91.1,2.2C89.3,18.6,82.9,34.2,73.3,47.7C63.8,61.2,51,72.5,36.2,79.3C21.4,86.1,4.6,88.4,-11.1,85.1C-26.8,81.8,-41.4,73,-54.2,62C-67,51,-78,37.8,-83.5,22.5C-89,7.2,-89,-10.2,-83.1,-24.8C-77.2,-39.4,-65.4,-51.2,-51.8,-59.2C-38.2,-67.2,-22.8,-71.4,-6.7,-62.6C9.4,-53.8,32.9,-86.7,47.5,-79.1Z" transform="translate(100 100)" />
      </svg>
      <svg class="decoration blob-2" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path fill="rgba(6, 182, 212, 0.12)" d="M39.9,-67.1C52.8,-60.3,65,-51.4,73.2,-39.2C81.4,-27,85.6,-11.5,84.5,3.3C83.4,18.1,77,32.2,67.5,43.4C58,54.6,45.4,62.9,31.8,68.4C18.2,73.9,3.6,76.6,-11.4,75.8C-26.4,75,-41.8,70.7,-54.1,62.1C-66.4,53.5,-75.6,40.6,-80.1,26.1C-84.6,11.6,-84.4,-4.5,-79.8,-18.8C-75.2,-33.1,-66.2,-45.6,-54.4,-53.1C-42.6,-60.6,-28,-63.1,-14.4,-66.6C-0.8,-70.1,11.8,-74.6,25.9,-74.3C40,-74,52.8,-68.9,39.9,-67.1Z" transform="translate(100 100)" />
      </svg>
      
      <!-- Floating circles -->
      <div class="decoration circle-1"></div>
      <div class="decoration circle-2"></div>
      <div class="decoration circle-3"></div>
      
      <!-- Wave lines -->
      <svg class="decoration wave-line" viewBox="0 0 400 100" xmlns="http://www.w3.org/2000/svg">
        <path fill="none" stroke="rgba(139, 92, 246, 0.1)" stroke-width="2" d="M0,50 Q100,0 200,50 T400,50" />
      </svg>
    </div>

    <div class="hero-bg"></div>
    <div class="container">
      <div class="hero-content">
        <div class="hero-text">
          <span class="hero-badge animate-fadeInUp">
            <Sparkles :size="16" />
            Solusi Pendengaran Profesional
          </span>
          <h1 class="hero-title animate-fadeInUp" style="animation-delay: 0.1s">
            Hadirkan Kejelasan 
            <span class="gradient-text">Pendengaran</span> 
            dalam Hidup Anda
          </h1>
          <p class="hero-subtitle animate-fadeInUp" style="animation-delay: 0.2s">
            Mutiara Hearing Center menghadirkan teknologi alat bantu dengar premium dari 
            <strong>Intertone</strong> dengan layanan konsultasi profesional dan 
            <strong>home visit</strong> ke seluruh Jabodetabek.
          </p>
          <div class="hero-actions animate-fadeInUp" style="animation-delay: 0.3s">
            <a href="https://wa.me/6281380926774?text=Halo%20Mutiara%20Hearing%2C%20saya%20ingin%20berkonsultasi%20mengenai%20alat%20bantu%20dengar" target="_blank" class="btn btn-whatsapp btn-lg">
              <MessageCircle :size="20" />
              Konsultasi Gratis
            </a>
            <router-link to="/produk" class="btn btn-secondary btn-lg">
              Jelajahi Produk
              <ArrowRight :size="20" />
            </router-link>
          </div>
          <div class="hero-stats animate-fadeInUp" style="animation-delay: 0.4s">
            <div class="stat">
              <span class="stat-number">500+</span>
              <span class="stat-label">Klien Terlayani</span>
            </div>
            <div class="stat">
              <span class="stat-number">10+</span>
              <span class="stat-label">Tahun Pengalaman</span>
            </div>
            <div class="stat">
              <span class="stat-number">100%</span>
              <span class="stat-label">Produk Original</span>
            </div>
          </div>
        </div>
        <div class="hero-image animate-fadeInUp" style="animation-delay: 0.3s">
          <div class="hero-image-wrapper">
            <img src="/images/products/INT_MV_Full_Family_Line_Up-removebg.png" alt="Koleksi Alat Bantu Dengar Intertone" />
          </div>
          <div class="hero-floating-card card-1">
            <div class="float-icon">
              <CheckCircle :size="20" />
            </div>
            <div>
              <strong>Layanan Home Visit</strong>
              <span>Ke Seluruh Jabodetabek</span>
            </div>
          </div>
          <div class="hero-floating-card card-2">
            <div class="float-icon accent">
              <Headphones :size="20" />
            </div>
            <div>
              <strong>Garansi Resmi</strong>
              <span>Produk 100% Original</span>
            </div>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup>
import { MessageCircle, ArrowRight, Sparkles, CheckCircle, Headphones } from 'lucide-vue-next'
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 120px;
  padding-bottom: 60px;
  overflow: hidden;
}

/* Decorations */
.hero-decorations {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.decoration {
  position: absolute;
}

.blob-1 {
  width: 600px;
  height: 600px;
  top: -150px;
  right: -100px;
  animation: float 20s ease-in-out infinite;
}

.blob-2 {
  width: 500px;
  height: 500px;
  bottom: -100px;
  left: -150px;
  animation: float 25s ease-in-out infinite reverse;
}

.circle-1 {
  width: 20px;
  height: 20px;
  background: var(--primary-300);
  border-radius: 50%;
  top: 20%;
  left: 10%;
  animation: float 8s ease-in-out infinite;
}

.circle-2 {
  width: 30px;
  height: 30px;
  background: var(--accent-300);
  border-radius: 50%;
  top: 60%;
  right: 15%;
  animation: float 10s ease-in-out infinite 2s;
}

.circle-3 {
  width: 15px;
  height: 15px;
  background: var(--primary-400);
  border-radius: 50%;
  bottom: 30%;
  left: 20%;
  animation: float 6s ease-in-out infinite 1s;
}

.wave-line {
  width: 400px;
  bottom: 20%;
  right: 5%;
  opacity: 0.5;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--primary-50) 0%, var(--sky-50) 50%, var(--accent-50) 100%);
  z-index: -2;
}

.hero-bg::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 80%;
  height: 150%;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%);
  z-index: -1;
}

.hero-bg::after {
  content: '';
  position: absolute;
  bottom: -30%;
  left: -10%;
  width: 60%;
  height: 100%;
  background: radial-gradient(circle, rgba(6, 182, 212, 0.08) 0%, transparent 70%);
  z-index: -1;
}

.hero-content {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-12);
  align-items: center;
}

@media (min-width: 1024px) {
  .hero-content {
    grid-template-columns: 1fr 1fr;
  }
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-2) var(--spacing-4);
  background: white;
  color: var(--primary-600);
  font-size: var(--font-size-sm);
  font-weight: var(--font-semibold);
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-md);
  margin-bottom: var(--spacing-6);
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  line-height: 1.15;
  margin-bottom: var(--spacing-6);
}

.hero-subtitle {
  font-size: var(--font-size-lg);
  color: var(--neutral-600);
  max-width: 540px;
  margin-bottom: var(--spacing-8);
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-10);
}

.hero-stats {
  display: flex;
  gap: var(--spacing-8);
  padding-top: var(--spacing-6);
  border-top: 1px solid var(--neutral-200);
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-bold);
  background: linear-gradient(135deg, var(--primary-600), var(--accent-500));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  font-size: var(--font-size-sm);
  color: var(--neutral-500);
}

.hero-image {
  position: relative;
  display: flex;
  justify-content: center;
}

.hero-image-wrapper {
  position: relative;
  z-index: 1;
}

.hero-image-wrapper::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 85%;
  height: 85%;
  background: linear-gradient(135deg, var(--primary-200), var(--accent-200));
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
  z-index: -1;
  animation: morph 10s ease-in-out infinite;
}

@keyframes morph {
  0%, 100% {
    border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
  }
  25% {
    border-radius: 58% 42% 75% 25% / 76% 46% 54% 24%;
  }
  50% {
    border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%;
  }
  75% {
    border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%;
  }
}

.hero-image img {
  max-width: 100%;
  height: auto;
  max-height: 500px;
  object-fit: contain;
  animation: float 4s ease-in-out infinite;
}

.hero-floating-card {
  position: absolute;
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-4);
  background: white;
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-lg);
  z-index: 2;
}

.float-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: var(--success-light);
  color: var(--success);
  border-radius: var(--radius-lg);
}

.float-icon.accent {
  background: var(--primary-100);
  color: var(--primary-600);
}

.hero-floating-card div:last-child {
  display: flex;
  flex-direction: column;
}

.hero-floating-card strong {
  font-size: var(--font-size-sm);
  color: var(--neutral-800);
}

.hero-floating-card span {
  font-size: var(--font-size-xs);
  color: var(--neutral-500);
}

.card-1 {
  top: 15%;
  left: -10px;
  animation: float 5s ease-in-out infinite;
}

.card-2 {
  bottom: 15%;
  right: -10px;
  animation: float 5s ease-in-out infinite 1s;
}



@media (max-width: 1024px) {
  .hero-image {
    order: -1;
  }

  .hero-floating-card {
    display: none;
  }

  .hero-stats {
    justify-content: center;
  }

  .blob-1, .blob-2, .wave-line {
    display: none;
  }
}

@media (max-width: 640px) {
  .hero-actions {
    flex-direction: column;
  }

  .hero-actions .btn {
    width: 100%;
    justify-content: center;
  }

  .hero-stats {
    gap: var(--spacing-4);
  }

  .circle-1, .circle-2, .circle-3 {
    display: none;
  }
}
</style>

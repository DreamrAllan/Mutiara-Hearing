<template>
  <main class="layanan-page">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <span class="page-badge">
          <Home :size="16" />
          Layanan Kami
        </span>
        <h1>Layanan <span class="gradient-text">Home Visit</span></h1>
        <p class="page-subtitle">
          Kami datang ke rumah Anda di area Jabodetabek untuk memberikan pelayanan terbaik
        </p>
      </div>
    </section>

    <!-- Main Services -->
    <section class="services-section section">
      <div class="container">
        <div class="services-grid">
          <div v-for="(service, index) in mainServices" :key="index" class="service-card card">
            <div class="service-icon" :style="{ background: service.gradient }">
              <component :is="service.icon" :size="28" />
            </div>
            <div class="service-content">
              <h3>{{ service.title }}</h3>
              <p>{{ service.description }}</p>
              <ul class="service-features">
                <li v-for="(feature, i) in service.features" :key="i">
                  <Check :size="16" />
                  {{ feature }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="how-it-works section">
      <div class="container">
        <h2 class="section-title">Bagaimana <span class="gradient-text">Cara Kerjanya?</span></h2>
        <p class="section-subtitle">
          Proses mudah untuk mendapatkan layanan home visit kami
        </p>

        <div class="steps-grid">
          <div v-for="(step, index) in steps" :key="index" class="step-card">
            <div class="step-number">{{ index + 1 }}</div>
            <div class="step-icon">
              <component :is="step.icon" :size="24" />
            </div>
            <h4>{{ step.title }}</h4>
            <p>{{ step.desc }}</p>
            <div v-if="index < steps.length - 1" class="step-arrow">
              <ArrowRight :size="24" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Coverage Area -->
    <section class="coverage-section section">
      <div class="container">
        <div class="coverage-grid">
          <div class="coverage-content">
            <h2>Area <span class="gradient-text">Layanan</span></h2>
            <p>
              Layanan home visit kami mencakup seluruh wilayah Jabodetabek. 
              Tim profesional kami siap mengunjungi rumah Anda di:
            </p>

            <div class="coverage-areas">
              <div v-for="area in coverageAreas" :key="area.city" class="area-item">
                <MapPin :size="18" />
                <div>
                  <strong>{{ area.city }}</strong>
                  <span>{{ area.regions }}</span>
                </div>
              </div>
            </div>

            <div class="coverage-note">
              <AlertCircle :size="20" />
              <p>
                <strong>Catatan:</strong> Untuk area di luar Jabodetabek, silakan hubungi kami 
                untuk informasi lebih lanjut.
              </p>
            </div>
          </div>
          <div class="coverage-visual">
            <div class="coverage-card">
              <h3>Booking Home Visit</h3>
              <p>Jadwalkan kunjungan kami ke rumah Anda sekarang!</p>
              <div class="booking-info">
                <div class="info-item">
                  <Calendar :size="18" />
                  <span>Tersedia: Rabu & Jumat</span>
                </div>
                <div class="info-item">
                  <Clock :size="18" />
                  <span>Jam: 09:00 - 17:00 WIB</span>
                </div>
                <div class="info-item">
                  <DollarSign :size="18" />
                  <span>Biaya: Gratis Konsultasi</span>
                </div>
              </div>
              <a href="https://wa.me/6281380926774?text=Halo%20Mutiara%20Hearing%2C%20saya%20ingin%20booking%20layanan%20home%20visit%20ke%20alamat%20saya" target="_blank" class="btn btn-whatsapp btn-lg booking-btn">
                <MessageCircle :size="20" />
                Booking Sekarang
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section with Dropdown -->
    <section class="faq-section section">
      <div class="container">
        <h2 class="section-title">Pertanyaan <span class="gradient-text">Umum</span></h2>
        <p class="section-subtitle">
          Jawaban untuk pertanyaan yang sering ditanyakan tentang layanan kami
        </p>

        <div class="faq-list">
          <div 
            v-for="(faq, index) in faqs" 
            :key="index" 
            class="faq-item"
            :class="{ 'active': activeFaq === index }"
          >
            <button class="faq-header" @click="toggleFaq(index)">
              <span class="faq-question">{{ faq.question }}</span>
              <div class="faq-icon">
                <ChevronDown :size="20" />
              </div>
            </button>
            <div class="faq-content">
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CTASection />
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { 
  Home, Check, ArrowRight, MapPin, AlertCircle, Calendar, Clock, 
  DollarSign, MessageCircle, Stethoscope, Settings, BookOpen, Wrench, ChevronDown
} from 'lucide-vue-next'
import CTASection from '@/components/sections/CTASection.vue'

const activeFaq = ref(null)

const toggleFaq = (index) => {
  activeFaq.value = activeFaq.value === index ? null : index
}

const mainServices = [
  {
    icon: Stethoscope,
    title: 'Konsultasi Pendengaran',
    description: 'Evaluasi kondisi pendengaran Anda dengan metode profesional di kenyamanan rumah.',
    features: [
      'Tes pendengaran dasar',
      'Analisis kebutuhan alat',
      'Rekomendasi produk',
      'Konsultasi gratis'
    ],
    gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
  },
  {
    icon: Settings,
    title: 'Fitting & Adjusting',
    description: 'Penyesuaian alat bantu dengar agar sesuai dengan telinga dan kebutuhan Anda.',
    features: [
      'Custom fitting',
      'Pengaturan volume',
      'Penyesuaian program',
      'Tes kenyamanan'
    ],
    gradient: 'linear-gradient(135deg, #10b981, #059669)'
  },
  {
    icon: BookOpen,
    title: 'Edukasi Penggunaan',
    description: 'Pelatihan lengkap cara menggunakan dan merawat alat bantu dengar Anda.',
    features: [
      'Cara pemakaian',
      'Pergantian baterai',
      'Pembersihan alat',
      'Tips perawatan'
    ],
    gradient: 'linear-gradient(135deg, #f59e0b, #d97706)'
  },
  {
    icon: Wrench,
    title: 'Service & Perbaikan',
    description: 'Layanan perawatan dan perbaikan untuk menjaga performa alat bantu dengar.',
    features: [
      'Check-up berkala',
      'Perbaikan ringan',
      'Penggantian parts',
      'Garansi service'
    ],
    gradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)'
  }
]

const steps = [
  {
    icon: MessageCircle,
    title: 'Hubungi Kami',
    desc: 'Chat via WhatsApp atau telepon untuk konsultasi awal'
  },
  {
    icon: Calendar,
    title: 'Jadwalkan Kunjungan',
    desc: 'Pilih hari dan jam yang sesuai dengan jadwal Anda'
  },
  {
    icon: Home,
    title: 'Tim Kami Datang',
    desc: 'Profesional kami mengunjungi rumah Anda sesuai jadwal'
  },
  {
    icon: Check,
    title: 'Layanan Selesai',
    desc: 'Nikmati pendengaran yang lebih baik dengan alat baru Anda'
  }
]

const coverageAreas = [
  { city: 'Jakarta', regions: 'Selatan, Timur, Barat, Utara, Pusat' },
  { city: 'Bogor', regions: 'Kota Bogor, Kabupaten Bogor' },
  { city: 'Depok', regions: 'Seluruh area Depok' },
  { city: 'Tangerang', regions: 'Kota Tangerang, Tangerang Selatan' },
  { city: 'Bekasi', regions: 'Kota Bekasi, Kabupaten Bekasi' }
]

const faqs = [
  {
    question: 'Apakah layanan home visit berbayar?',
    answer: 'Konsultasi dan demo produk di rumah Anda gratis! Anda hanya membayar jika memutuskan untuk membeli alat bantu dengar.'
  },
  {
    question: 'Berapa lama waktu kunjungan?',
    answer: 'Kunjungan biasanya memakan waktu 1-2 jam, tergantung kebutuhan konsultasi dan fitting yang diperlukan.'
  },
  {
    question: 'Hari apa saja layanan home visit tersedia?',
    answer: 'Layanan home visit tersedia setiap hari Rabu dan Jumat, dari jam 09:00 hingga 17:00 WIB.'
  },
  {
    question: 'Bagaimana jika saya tidak cocok dengan alat yang dibeli?',
    answer: 'Kami menyediakan garansi dan periode trial. Jika tidak cocok, kami akan membantu penyesuaian atau penggantian sesuai kebijakan garansi.'
  },
  {
    question: 'Apakah bisa demo beberapa jenis alat sekaligus?',
    answer: 'Tentu! Tim kami akan membawa beberapa pilihan alat bantu dengar sesuai dengan kebutuhan Anda untuk dicoba.'
  },
  {
    question: 'Bagaimana cara booking home visit?',
    answer: 'Cukup hubungi kami via WhatsApp di 0813-8092-6774, informasikan alamat dan waktu yang diinginkan, dan kami akan mengkonfirmasi jadwal kunjungan.'
  }
]
</script>

<style scoped>
.layanan-page {
  padding-top: 80px;
}

.page-hero {
  padding: var(--spacing-16) 0;
  background: linear-gradient(135deg, var(--primary-50), var(--sky-50), var(--accent-50));
  text-align: center;
}

.page-badge {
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
  margin-bottom: var(--spacing-6);
}

.page-hero h1 {
  margin-bottom: var(--spacing-4);
}

.page-subtitle {
  font-size: var(--font-size-lg);
  color: var(--neutral-600);
  max-width: 600px;
  margin: 0 auto;
}

/* Services Section */
.services-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: var(--spacing-6);
}

@media (min-width: 768px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.service-card {
  display: flex;
  gap: var(--spacing-6);
  padding: var(--spacing-8);
}

.service-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  color: white;
  border-radius: var(--radius-xl);
  flex-shrink: 0;
}

.service-content h3 {
  margin-bottom: var(--spacing-3);
}

.service-content > p {
  color: var(--neutral-600);
  margin-bottom: var(--spacing-4);
  line-height: 1.7;
}

.service-features {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.service-features li {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  color: var(--neutral-600);
  font-size: var(--font-size-sm);
}

.service-features li svg {
  color: var(--success);
}

/* How It Works */
.how-it-works {
  background: var(--neutral-50);
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: var(--spacing-6);
  margin-top: var(--spacing-12);
}

@media (min-width: 768px) {
  .steps-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .steps-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.step-card {
  position: relative;
  text-align: center;
  padding: var(--spacing-6);
}

.step-number {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 32px;
  height: 32px;
  background: var(--primary-600);
  color: white;
  font-weight: var(--font-bold);
  font-size: var(--font-size-sm);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
}

.step-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  background: white;
  color: var(--primary-600);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
  margin: var(--spacing-6) 0;
}

.step-card h4 {
  margin-bottom: var(--spacing-2);
}

.step-card p {
  color: var(--neutral-600);
  font-size: var(--font-size-sm);
  margin: 0;
}

.step-arrow {
  display: none;
  position: absolute;
  right: -20px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--neutral-300);
}

@media (min-width: 1024px) {
  .step-arrow {
    display: block;
  }
}

/* Coverage Section */
.coverage-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-12);
  align-items: start;
}

@media (min-width: 1024px) {
  .coverage-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.coverage-content h2 {
  margin-bottom: var(--spacing-4);
}

.coverage-content > p {
  color: var(--neutral-600);
  margin-bottom: var(--spacing-8);
  line-height: 1.7;
}

.coverage-areas {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-6);
}

.area-item {
  display: flex;
  gap: var(--spacing-3);
}

.area-item svg {
  color: var(--primary-600);
  flex-shrink: 0;
  margin-top: 2px;
}

.area-item div {
  display: flex;
  flex-direction: column;
}

.area-item strong {
  color: var(--neutral-800);
}

.area-item span {
  color: var(--neutral-500);
  font-size: var(--font-size-sm);
}

.coverage-note {
  display: flex;
  gap: var(--spacing-3);
  padding: var(--spacing-4);
  background: var(--accent-50);
  border-radius: var(--radius-lg);
  border-left: 4px solid var(--accent-500);
}

.coverage-note svg {
  color: var(--accent-600);
  flex-shrink: 0;
}

.coverage-note p {
  color: var(--neutral-700);
  font-size: var(--font-size-sm);
  margin: 0;
}

.coverage-card {
  background: linear-gradient(135deg, var(--primary-600), var(--primary-800));
  color: white;
  padding: var(--spacing-8);
  border-radius: var(--radius-2xl);
}

.coverage-card h3 {
  color: white;
  margin-bottom: var(--spacing-2);
}

.coverage-card > p {
  color: var(--primary-100);
  margin-bottom: var(--spacing-6);
}

.booking-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-6);
  padding: var(--spacing-4);
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-lg);
}

.booking-info .info-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
}

.booking-info .info-item span {
  font-size: var(--font-size-sm);
}

.booking-btn {
  width: 100%;
  justify-content: center;
}

/* FAQ Section - Dropdown */
.faq-section {
  background: var(--neutral-50);
}

.faq-list {
  max-width: 800px;
  margin: var(--spacing-12) auto 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.faq-item {
  background: white;
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
}

.faq-item:hover {
  box-shadow: var(--shadow-md);
}

.faq-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-4);
  padding: var(--spacing-5) var(--spacing-6);
  background: none;
  border: none;
  cursor: pointer;
  font-family: var(--font-family);
  text-align: left;
}

.faq-question {
  font-size: var(--font-size-base);
  font-weight: var(--font-semibold);
  color: var(--neutral-800);
}

.faq-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: var(--neutral-100);
  border-radius: var(--radius-full);
  color: var(--neutral-500);
  flex-shrink: 0;
  transition: all var(--transition-base);
}

.faq-item.active .faq-icon {
  background: var(--primary-100);
  color: var(--primary-600);
  transform: rotate(180deg);
}

.faq-content {
  max-height: 0;
  overflow: hidden;
  transition: all 0.3s ease;
}

.faq-item.active .faq-content {
  max-height: 200px;
}

.faq-content p {
  padding: 0 var(--spacing-6) var(--spacing-5);
  color: var(--neutral-600);
  line-height: 1.7;
  margin: 0;
}

@media (max-width: 768px) {
  .service-card {
    flex-direction: column;
    text-align: center;
  }

  .service-features {
    align-items: center;
  }
}
</style>

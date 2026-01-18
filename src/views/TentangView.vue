<template>
  <main class="tentang-page">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <span class="page-badge">
          <Info :size="16" />
          Tentang Kami
        </span>
        <h1>Mengenal <span class="gradient-text">Mutiara Hearing Center</span></h1>
        <p class="page-subtitle">
          Pusat alat bantu dengar berkualitas dengan layanan terbaik di Jakarta
        </p>
      </div>
    </section>

    <!-- About Section -->
    <section class="about-section section">
      <div class="container">
        <div class="about-grid">
          <div class="about-content">
            <h2>Siapa Kami?</h2>
            <p>
              <strong>Mutiara Hearing Center</strong> adalah pusat penjualan alat bantu dengar 
              yang berlokasi di Jakarta Selatan. Kami menyediakan berbagai jenis alat bantu dengar 
              berkualitas dari brand ternama seperti <strong>Intertone</strong> dan <strong>Hansatone</strong>.
            </p>
            <p>
              Dengan pengalaman lebih dari 10 tahun dalam bidang kesehatan pendengaran, kami 
              berkomitmen untuk membantu setiap pelanggan mendapatkan solusi pendengaran terbaik 
              sesuai dengan kebutuhan dan budget mereka.
            </p>
            <p>
              Kami memahami bahwa tidak semua orang dapat dengan mudah datang ke toko, oleh karena 
              itu kami menyediakan layanan <strong>Home Visit</strong> ke seluruh area Jabodetabek 
              untuk kenyamanan pelanggan.
            </p>
          </div>
          <div class="about-image">
            <img src="/images/products/INT_MV_User_Case_BTE_70.jpg" alt="Pengguna alat bantu dengar" />
          </div>
        </div>
      </div>
    </section>

    <!-- Vision Mission -->
    <section class="vision-mission section">
      <div class="container">
        <div class="vm-grid grid grid-2">
          <div class="vm-card card">
            <div class="vm-icon">
              <Eye :size="32" />
            </div>
            <h3>Visi</h3>
            <p>
              Menjadi pusat alat bantu dengar terpercaya di Indonesia yang memberikan 
              solusi pendengaran berkualitas dengan pelayanan terbaik untuk meningkatkan 
              kualitas hidup masyarakat.
            </p>
          </div>
          <div class="vm-card card">
            <div class="vm-icon mission">
              <Target :size="32" />
            </div>
            <h3>Misi</h3>
            <ul>
              <li>Menyediakan produk alat bantu dengar berkualitas dengan harga terjangkau</li>
              <li>Memberikan layanan konsultasi profesional dan ramah</li>
              <li>Memperluas jangkauan layanan home visit untuk kemudahan pelanggan</li>
              <li>Memberikan edukasi tentang kesehatan pendengaran kepada masyarakat</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="values-section section">
      <div class="container">
        <h2 class="section-title">Nilai-Nilai <span class="gradient-text">Kami</span></h2>
        <p class="section-subtitle">
          Prinsip yang kami pegang dalam melayani setiap pelanggan
        </p>

        <div class="values-grid grid grid-4">
          <div v-for="(value, index) in values" :key="index" class="value-card">
            <div class="value-icon" :style="{ background: value.color }">
              <component :is="value.icon" :size="24" />
            </div>
            <h4>{{ value.title }}</h4>
            <p>{{ value.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Location -->
    <section class="location-section section">
      <div class="container">
        <div class="location-grid">
          <div class="location-info">
            <h2>Kunjungi <span class="gradient-text">Toko Kami</span></h2>
            <p>
              Kami berlokasi di Jakarta Selatan dan siap melayani Anda dengan sepenuh hati.
            </p>
            
            <div class="info-list">
              <div class="info-item">
                <MapPin :size="20" />
                <div>
                  <strong>Alamat</strong>
                  <span>Jl. Dr. Saharjo No.98 C, Menteng Atas, Setiabudi, Jakarta Selatan 12960</span>
                </div>
              </div>
              <div class="info-item">
                <Clock :size="20" />
                <div>
                  <strong>Jam Operasional</strong>
                  <span>Rabu & Jumat: 09:00 - 17:00 WIB</span>
                </div>
              </div>
              <div class="info-item">
                <Phone :size="20" />
                <div>
                  <strong>Telepon / WhatsApp</strong>
                  <span>0813-8092-6774</span>
                </div>
              </div>
            </div>

            <a href="https://maps.google.com/?q=Jl.+Dr.+Saharjo+No.98+C,+Menteng+Atas,+Setiabudi,+Jakarta+Selatan+12960" target="_blank" class="btn btn-primary">
              <MapPin :size="18" />
              Buka di Google Maps
            </a>
          </div>
          <div class="location-map">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2!2d106.85!3d-6.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTMnMTIuMCJTIDEwNsKwNTEnMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
              width="100%" 
              height="400" 
              style="border:0; border-radius: 16px;" 
              allowfullscreen="" 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>

    <CTASection />
  </main>
</template>

<script setup>
import { Info, Eye, Target, Heart, Shield, Users, Zap, MapPin, Clock, Phone } from 'lucide-vue-next'
import CTASection from '@/components/sections/CTASection.vue'

const values = [
  {
    icon: Heart,
    title: 'Kepedulian',
    desc: 'Kami peduli terhadap kesehatan pendengaran setiap pelanggan',
    color: 'linear-gradient(135deg, #ef4444, #dc2626)'
  },
  {
    icon: Shield,
    title: 'Kepercayaan',
    desc: 'Produk original dengan garansi resmi dan pelayanan jujur',
    color: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
  },
  {
    icon: Users,
    title: 'Profesional',
    desc: 'Tim terlatih yang siap membantu dengan keahlian terbaik',
    color: 'linear-gradient(135deg, #10b981, #059669)'
  },
  {
    icon: Zap,
    title: 'Responsif',
    desc: 'Pelayanan cepat dan tanggap terhadap kebutuhan pelanggan',
    color: 'linear-gradient(135deg, #f59e0b, #d97706)'
  }
]
</script>

<style scoped>
.tentang-page {
  padding-top: 80px;
}

.page-hero {
  padding: var(--spacing-16) 0;
  background: linear-gradient(135deg, var(--primary-50), var(--primary-100));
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

/* About Section */
.about-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-12);
  align-items: center;
}

@media (min-width: 1024px) {
  .about-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.about-content h2 {
  margin-bottom: var(--spacing-6);
}

.about-content p {
  color: var(--neutral-600);
  line-height: 1.8;
}

.about-image img {
  width: 100%;
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-xl);
}

/* Vision Mission */
.vision-mission {
  background: var(--neutral-50);
}

.vm-card {
  padding: var(--spacing-8);
  text-align: center;
}

.vm-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  background: linear-gradient(135deg, var(--primary-500), var(--primary-700));
  color: white;
  border-radius: var(--radius-xl);
  margin-bottom: var(--spacing-6);
}

.vm-icon.mission {
  background: linear-gradient(135deg, var(--accent-500), var(--accent-700));
}

.vm-card h3 {
  margin-bottom: var(--spacing-4);
}

.vm-card p {
  color: var(--neutral-600);
  line-height: 1.7;
  margin: 0;
}

.vm-card ul {
  text-align: left;
  color: var(--neutral-600);
  line-height: 1.8;
}

.vm-card ul li {
  position: relative;
  padding-left: var(--spacing-6);
  margin-bottom: var(--spacing-2);
}

.vm-card ul li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--accent-500);
  font-weight: var(--font-bold);
}

/* Values */
.values-grid {
  margin-top: var(--spacing-12);
}

.value-card {
  text-align: center;
  padding: var(--spacing-6);
}

.value-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  color: white;
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-4);
}

.value-card h4 {
  margin-bottom: var(--spacing-2);
}

.value-card p {
  color: var(--neutral-600);
  font-size: var(--font-size-sm);
  margin: 0;
}

/* Location */
.location-section {
  background: var(--neutral-50);
}

.location-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-12);
  align-items: center;
}

@media (min-width: 1024px) {
  .location-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.location-info h2 {
  margin-bottom: var(--spacing-4);
}

.location-info > p {
  color: var(--neutral-600);
  margin-bottom: var(--spacing-8);
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-8);
}

.info-item {
  display: flex;
  gap: var(--spacing-4);
}

.info-item svg {
  color: var(--primary-600);
  flex-shrink: 0;
  margin-top: 2px;
}

.info-item div {
  display: flex;
  flex-direction: column;
}

.info-item strong {
  color: var(--neutral-800);
  margin-bottom: var(--spacing-1);
}

.info-item span {
  color: var(--neutral-600);
  font-size: var(--font-size-sm);
}
</style>

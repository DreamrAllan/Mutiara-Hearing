<template>
  <main class="kontak-page">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <span class="page-badge">
          <MessageCircle :size="16" />
          Hubungi Kami
        </span>
        <h1>Kontak <span class="gradient-text">Mutiara Hearing</span></h1>
        <p class="page-subtitle">
          Kami siap membantu Anda! Hubungi kami untuk konsultasi atau informasi lebih lanjut
        </p>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="contact-section section">
      <div class="container">
        <div class="contact-grid">
          <!-- Contact Info -->
          <div class="contact-info">
            <h2>Informasi <span class="gradient-text">Kontak</span></h2>
            <p>
              Jangan ragu untuk menghubungi kami! Tim kami siap membantu menjawab 
              pertanyaan Anda tentang alat bantu dengar dan layanan kami.
            </p>

            <div class="info-cards">
              <div class="info-card">
                <div class="info-icon whatsapp">
                  <MessageCircle :size="24" />
                </div>
                <div class="info-content">
                  <h4>WhatsApp</h4>
                  <p>Chat langsung dengan tim kami</p>
                  <a href="https://wa.me/6281380926774" target="_blank">0813-8092-6774</a>
                </div>
              </div>

              <div class="info-card">
                <div class="info-icon phone">
                  <Phone :size="24" />
                </div>
                <div class="info-content">
                  <h4>Telepon</h4>
                  <p>Hubungi kami langsung</p>
                  <a href="tel:+6281380926774">0813-8092-6774</a>
                </div>
              </div>

              <div class="info-card">
                <div class="info-icon location">
                  <MapPin :size="24" />
                </div>
                <div class="info-content">
                  <h4>Alamat</h4>
                  <p>Jl. Dr. Saharjo No.98 C, Menteng Atas, Setiabudi, Jakarta Selatan 12960</p>
                </div>
              </div>

              <div class="info-card">
                <div class="info-icon clock">
                  <Clock :size="24" />
                </div>
                <div class="info-content">
                  <h4>Jam Operasional</h4>
                  <p>Rabu & Jumat: 09:00 - 17:00 WIB</p>
                </div>
              </div>
            </div>

            <div class="quick-actions">
              <a href="https://wa.me/6281380926774?text=Halo%20Mutiara%20Hearing%2C%20saya%20ingin%20bertanya%20tentang%20alat%20bantu%20dengar" target="_blank" class="btn btn-whatsapp btn-lg">
                <MessageCircle :size="20" />
                Chat via WhatsApp
              </a>
              <a href="https://maps.google.com/?q=Jl.+Dr.+Saharjo+No.98+C,+Menteng+Atas,+Setiabudi,+Jakarta+Selatan+12960" target="_blank" class="btn btn-secondary btn-lg">
                <MapPin :size="20" />
                Buka di Maps
              </a>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="contact-form-wrapper">
            <div class="form-card card">
              <h3>Kirim Pesan</h3>
              <p>Isi form di bawah dan kami akan segera menghubungi Anda</p>

              <form @submit.prevent="handleSubmit" class="contact-form">
                <div class="form-group">
                  <label for="name">Nama Lengkap</label>
                  <input 
                    type="text" 
                    id="name" 
                    v-model="form.name" 
                    placeholder="Masukkan nama Anda"
                    required
                  />
                </div>

                <div class="form-group">
                  <label for="phone">Nomor WhatsApp</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    v-model="form.phone" 
                    placeholder="Contoh: 08123456789"
                    required
                  />
                </div>

                <div class="form-group">
                  <label for="subject">Subjek</label>
                  <select id="subject" v-model="form.subject" required>
                    <option value="">Pilih subjek</option>
                    <option value="konsultasi">Konsultasi Alat Bantu Dengar</option>
                    <option value="homevisit">Booking Home Visit</option>
                    <option value="produk">Informasi Produk</option>
                    <option value="service">Service & Perbaikan</option>
                    <option value="lainnya">Lainnya</option>
                  </select>
                </div>

                <div class="form-group">
                  <label for="message">Pesan</label>
                  <textarea 
                    id="message" 
                    v-model="form.message" 
                    rows="4"
                    placeholder="Tulis pesan Anda di sini..."
                    required
                  ></textarea>
                </div>

                <button type="submit" class="btn btn-primary btn-lg submit-btn">
                  <Send :size="18" />
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="map-section">
      <div class="container">
        <h2 class="section-title">Lokasi <span class="gradient-text">Kami</span></h2>
        <p class="section-subtitle">
          Kunjungi toko kami di Jakarta Selatan
        </p>
        <div class="map-wrapper">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2!2d106.85!3d-6.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTMnMTIuMCJTIDEwNsKwNTEnMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
            width="100%" 
            height="450" 
            style="border:0; border-radius: 16px;" 
            allowfullscreen="" 
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>

    <CTASection />
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { MessageCircle, Phone, MapPin, Clock, Send } from 'lucide-vue-next'
import CTASection from '@/components/sections/CTASection.vue'

const form = ref({
  name: '',
  phone: '',
  subject: '',
  message: ''
})

const handleSubmit = () => {
  const { name, phone, subject, message } = form.value
  const subjectText = {
    konsultasi: 'Konsultasi Alat Bantu Dengar',
    homevisit: 'Booking Home Visit',
    produk: 'Informasi Produk',
    service: 'Service & Perbaikan',
    lainnya: 'Pertanyaan Lainnya'
  }

  const whatsappMessage = `Halo Mutiara Hearing,

Nama: ${name}
No. HP: ${phone}
Subjek: ${subjectText[subject] || subject}

Pesan:
${message}`

  const encodedMessage = encodeURIComponent(whatsappMessage)
  window.open(`https://wa.me/6281380926774?text=${encodedMessage}`, '_blank')
}
</script>

<style scoped>
.kontak-page {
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

/* Contact Section */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-12);
}

@media (min-width: 1024px) {
  .contact-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.contact-info h2 {
  margin-bottom: var(--spacing-4);
}

.contact-info > p {
  color: var(--neutral-600);
  margin-bottom: var(--spacing-8);
  line-height: 1.7;
}

.info-cards {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-8);
}

.info-card {
  display: flex;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
  background: var(--neutral-50);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.info-card:hover {
  background: var(--primary-50);
}

.info-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: var(--radius-lg);
  color: white;
  flex-shrink: 0;
}

.info-icon.whatsapp {
  background: linear-gradient(135deg, #25d366, #128c7e);
}

.info-icon.phone {
  background: linear-gradient(135deg, var(--primary-500), var(--primary-700));
}

.info-icon.location {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.info-icon.clock {
  background: linear-gradient(135deg, var(--accent-500), var(--accent-700));
}

.info-content h4 {
  font-size: var(--font-size-base);
  margin-bottom: var(--spacing-1);
}

.info-content p {
  color: var(--neutral-600);
  font-size: var(--font-size-sm);
  margin: 0;
}

.info-content a {
  color: var(--primary-600);
  font-weight: var(--font-semibold);
  text-decoration: none;
}

.info-content a:hover {
  text-decoration: underline;
}

.quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-4);
}

/* Form */
.form-card {
  padding: var(--spacing-8);
}

.form-card h3 {
  margin-bottom: var(--spacing-2);
}

.form-card > p {
  color: var(--neutral-600);
  margin-bottom: var(--spacing-6);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-5);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.form-group label {
  font-weight: var(--font-medium);
  color: var(--neutral-700);
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: var(--spacing-3) var(--spacing-4);
  border: 2px solid var(--neutral-200);
  border-radius: var(--radius-lg);
  font-family: var(--font-family);
  font-size: var(--font-size-base);
  transition: all var(--transition-fast);
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: var(--neutral-400);
}

.form-group select {
  cursor: pointer;
  background: white;
}

.form-group textarea {
  resize: vertical;
  min-height: 100px;
}

.submit-btn {
  width: 100%;
  justify-content: center;
  margin-top: var(--spacing-2);
}

/* Map Section */
.map-section {
  padding: var(--spacing-16) 0;
  background: var(--neutral-50);
}

.map-wrapper {
  margin-top: var(--spacing-8);
  border-radius: var(--radius-2xl);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

@media (max-width: 640px) {
  .quick-actions {
    flex-direction: column;
  }

  .quick-actions .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>

<template>
  <section class="cta-section">
    <div class="container">
      <div class="cta-card">
        <div class="cta-content">
          <h2>Siap Mendengar Dunia Lebih Jelas?</h2>
          <p>
            Konsultasikan kebutuhan alat bantu dengar Anda dengan tim profesional kami. 
            Gratis konsultasi dan tersedia layanan home visit.
          </p>
          <div class="cta-actions">
            <a href="https://wa.me/6281380926774?text=Halo%20Mutiara%20Hearing%2C%20saya%20ingin%20konsultasi%20tentang%20alat%20bantu%20dengar" target="_blank" class="btn btn-whatsapp btn-lg">
              <MessageCircle :size="20" />
              Chat via WhatsApp
            </a>
            <a href="tel:+6281380926774" class="btn btn-secondary btn-lg cta-phone">
              <Phone :size="20" />
              0813-8092-6774
            </a>
          </div>
        </div>
        <div class="cta-decoration">
          <div class="decoration-circle circle-1"></div>
          <div class="decoration-circle circle-2"></div>
          <div class="decoration-circle circle-3"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { MessageCircle, Phone } from 'lucide-vue-next'
</script>

<style scoped>
.cta-section {
  padding: var(--spacing-16) 0;
  background: var(--neutral-50);
}

.cta-card {
  position: relative;
  padding: var(--spacing-12) var(--spacing-8);
  background: linear-gradient(135deg, var(--primary-500), var(--primary-700), var(--accent-600));
  border-radius: var(--radius-3xl);
  overflow: hidden;
  text-align: center;
}

@media (min-width: 768px) {
  .cta-card {
    padding: var(--spacing-16) var(--spacing-12);
  }
}

.cta-content {
  position: relative;
  z-index: 1;
}

.cta-content h2 {
  color: white;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  margin-bottom: var(--spacing-4);
}

.cta-content p {
  color: var(--primary-100);
  font-size: var(--font-size-lg);
  max-width: 600px;
  margin: 0 auto var(--spacing-8);
  line-height: 1.7;
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--spacing-4);
}

.cta-phone {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
  color: white;
}

.cta-phone:hover {
  background: rgba(255, 255, 255, 0.25);
  color: white;
}

.cta-decoration {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.decoration-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
}

.circle-1 {
  width: 300px;
  height: 300px;
  top: -100px;
  right: -100px;
}

.circle-2 {
  width: 200px;
  height: 200px;
  bottom: -50px;
  left: -50px;
}

.circle-3 {
  width: 150px;
  height: 150px;
  top: 50%;
  left: 30%;
  transform: translateY(-50%);
}

@media (max-width: 640px) {
  .cta-actions {
    flex-direction: column;
  }

  .cta-actions .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>

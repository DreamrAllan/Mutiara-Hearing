<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <!-- Company Info -->
        <div class="footer-section">
          <div class="footer-brand">
            <img src="/images/logo.png" alt="Mutiara Hearing Center" class="footer-logo" />
          </div>
          <p class="footer-desc">
            Pusat alat bantu dengar berkualitas dengan layanan home visit di area Jabodetabek. 
            Kami menyediakan produk terbaik dari Intertone dan Hansatone.
          </p>
          <div class="footer-social">
            <a href="https://wa.me/6281380926774" target="_blank" aria-label="WhatsApp">
              <MessageCircle :size="20" />
            </a>
            <a href="#" aria-label="Instagram">
              <Instagram :size="20" />
            </a>
            <a href="#" aria-label="Facebook">
              <Facebook :size="20" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="footer-section">
          <h4>Menu</h4>
          <ul class="footer-links">
            <li><router-link to="/">Beranda</router-link></li>
            <li><router-link to="/tentang">Tentang Kami</router-link></li>
            <li><router-link to="/produk">Produk</router-link></li>
            <li><router-link to="/layanan">Layanan</router-link></li>
            <li><router-link to="/kontak">Kontak</router-link></li>
          </ul>
        </div>

        <!-- Products -->
        <div class="footer-section">
          <h4>Produk</h4>
          <ul class="footer-links">
            <li><router-link to="/produk">Behind-The-Ear (BTE)</router-link></li>
            <li><router-link to="/produk">Receiver-In-Ear (RIE)</router-link></li>
            <li><router-link to="/produk">In-The-Ear (ITE)</router-link></li>
            <li><router-link to="/produk">Completely-In-Canal (CIC)</router-link></li>
            <li><router-link to="/produk">Aksesoris</router-link></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="footer-section">
          <h4>Hubungi Kami</h4>
          <ul class="footer-contact">
            <li>
              <MapPin :size="18" />
              <span>Jl. Dr. Saharjo No.98 C, Menteng Atas, Setiabudi, Jakarta Selatan 12960</span>
            </li>
            <li>
              <Phone :size="18" />
              <a href="tel:+6281380926774">0813-8092-6774</a>
            </li>
            <li>
              <Clock :size="18" />
              <span>Rabu & Jumat: 09:00 - 17:00</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} Mutiara Hearing Center. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { MapPin, Phone, Clock, MessageCircle, Instagram, Facebook } from 'lucide-vue-next'

const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.footer {
  background: linear-gradient(180deg, var(--primary-900), var(--neutral-900));
  color: var(--neutral-300);
  padding: var(--spacing-16) 0 var(--spacing-6);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-10);
}

@media (min-width: 640px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .footer-grid {
    grid-template-columns: 2fr 1fr 1fr 1.5fr;
  }
}

.footer-section h4 {
  color: white;
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-6);
  position: relative;
}

.footer-section h4::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 40px;
  height: 3px;
  background: linear-gradient(90deg, var(--primary-500), var(--accent-500));
  border-radius: var(--radius-full);
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-4);
}

.footer-logo {
  height: 50px;
  width: auto;
}

.footer-brand h3 {
  color: white;
  font-size: var(--font-size-xl);
}

.footer-desc {
  color: var(--neutral-400);
  line-height: 1.7;
  margin-bottom: var(--spacing-6);
}

.footer-social {
  display: flex;
  gap: var(--spacing-3);
}

.footer-social a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: var(--neutral-700);
  color: white;
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.footer-social a:hover {
  background: var(--primary-600);
  transform: translateY(-3px);
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.footer-links a {
  color: var(--neutral-400);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.footer-links a:hover {
  color: white;
  padding-left: var(--spacing-2);
}

.footer-contact {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.footer-contact li {
  display: flex;
  gap: var(--spacing-3);
  color: var(--neutral-400);
}

.footer-contact li svg {
  flex-shrink: 0;
  color: var(--primary-400);
  margin-top: 2px;
}

.footer-contact a {
  color: var(--neutral-400);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.footer-contact a:hover {
  color: var(--primary-400);
}

.footer-bottom {
  margin-top: var(--spacing-12);
  padding-top: var(--spacing-6);
  border-top: 1px solid var(--neutral-700);
  text-align: center;
}

.footer-bottom p {
  color: var(--neutral-500);
  font-size: var(--font-size-sm);
  margin: 0;
}
</style>

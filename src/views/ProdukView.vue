<template>
  <main class="produk-page">
    <!-- Decorative Blobs -->
    <div class="page-decorations">
      <svg class="blob blob-1" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path fill="rgba(139, 92, 246, 0.08)" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90,-16.3,88.5,-0.9C87,14.5,81.4,29,72.9,41.8C64.4,54.6,53,65.6,39.6,73.3C26.2,81,10.8,85.4,-4.4,83.9C-19.6,82.4,-39.2,75,-53.2,63C-67.2,51,-75.6,34.4,-79.8,16.8C-84,-0.8,-84,-19.4,-77.8,-35C-71.6,-50.6,-59.2,-63.2,-44.8,-70.3C-30.4,-77.4,-14,-79,-0.1,-78.8C13.8,-78.6,27.6,-76.6,44.7,-76.4Z" transform="translate(100 100)" />
      </svg>
      <svg class="blob blob-2" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path fill="rgba(6, 182, 212, 0.06)" d="M39.9,-67.1C52.8,-60.3,65,-51.4,73.2,-39.2C81.4,-27,85.6,-11.5,84.5,3.3C83.4,18.1,77,32.2,67.5,43.4C58,54.6,45.4,62.9,31.8,68.4C18.2,73.9,3.6,76.6,-11.4,75.8C-26.4,75,-41.8,70.7,-54.1,62.1C-66.4,53.5,-75.6,40.6,-80.1,26.1C-84.6,11.6,-84.4,-4.5,-79.8,-18.8C-75.2,-33.1,-66.2,-45.6,-54.4,-53.1C-42.6,-60.6,-28,-63.1,-14.4,-66.6C-0.8,-70.1,11.8,-74.6,25.9,-74.3C40,-74,52.8,-68.9,39.9,-67.1Z" transform="translate(100 100)" />
      </svg>
    </div>

    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <span class="page-badge">
          <Headphones :size="16" />
          Koleksi Produk Premium
        </span>
        <h1>Temukan Solusi <span class="gradient-text">Pendengaran Terbaik</span></h1>
        <p class="page-subtitle">
          Jelajahi rangkaian lengkap alat bantu dengar berkualitas tinggi dari Intertone 
          yang dirancang untuk berbagai kebutuhan pendengaran
        </p>
      </div>
    </section>

    <!-- Filter Section -->
    <section class="filter-section">
      <div class="container">
        <div class="filter-wrapper">
          <div class="filter-group">
            <label>Kategori:</label>
            <div class="filter-buttons">
              <button 
                v-for="category in categories" 
                :key="category.id"
                :class="['filter-btn', { active: selectedCategory === category.id }]"
                @click="selectedCategory = category.id"
              >
                {{ category.name }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="products-section section">
      <div class="container">
        <div class="products-header">
          <p class="products-count">
            Menampilkan <strong>{{ filteredProducts.length }}</strong> produk
          </p>
        </div>

        <div class="products-grid grid grid-3">
          <router-link 
            v-for="product in filteredProducts" 
            :key="product.id" 
            :to="`/produk/${product.slug}`"
            class="product-card card"
          >
            <div class="product-image">
              <img :src="product.image" :alt="product.name" loading="lazy" />
              <span class="product-badge">{{ product.category }}</span>
            </div>
            <div class="product-content">
              <span class="product-brand">{{ product.brand }}</span>
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-tagline">{{ product.tagline }}</p>
              <div class="product-features">
                <span v-for="feature in product.features.slice(0, 3)" :key="feature" class="feature-tag">
                  {{ feature }}
                </span>
              </div>
              <div class="product-action">
                <span class="view-detail">
                  Lihat Detail
                  <ArrowRight :size="16" />
                </span>
              </div>
            </div>
          </router-link>
        </div>

        <div v-if="filteredProducts.length === 0" class="no-products">
          <Package :size="64" />
          <h3>Produk Tidak Ditemukan</h3>
          <p>Silakan pilih kategori lain atau hubungi kami untuk informasi lebih lanjut</p>
        </div>
      </div>
    </section>

    <!-- Info Section -->
    <section class="info-section section">
      <div class="container">
        <div class="info-grid grid grid-2">
          <div class="info-card card">
            <div class="info-icon">
              <HelpCircle :size="28" />
            </div>
            <h3>Butuh Bantuan Memilih?</h3>
            <p>
              Tim audiologi profesional kami siap memberikan rekomendasi terbaik 
              berdasarkan hasil evaluasi pendengaran Anda. Konsultasi gratis!
            </p>
            <a href="https://wa.me/6281380926774?text=Halo%20Mutiara%20Hearing%2C%20saya%20ingin%20konsultasi%20untuk%20memilih%20alat%20bantu%20dengar%20yang%20tepat" target="_blank" class="btn btn-primary">
              <MessageCircle :size="18" />
              Konsultasi Gratis
            </a>
          </div>
          <div class="info-card card">
            <div class="info-icon accent">
              <Truck :size="28" />
            </div>
            <h3>Layanan Home Visit</h3>
            <p>
              Kami menyediakan layanan kunjungan ke rumah untuk demo produk, 
              fitting, dan konsultasi di kenyamanan rumah Anda.
            </p>
            <a href="https://wa.me/6281380926774?text=Halo%20Mutiara%20Hearing%2C%20saya%20ingin%20booking%20layanan%20home%20visit" target="_blank" class="btn btn-whatsapp">
              <Calendar :size="18" />
              Booking Home Visit
            </a>
          </div>
        </div>
      </div>
    </section>

    <CTASection />
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Headphones, MessageCircle, Package, HelpCircle, Truck, Calendar, ArrowRight } from 'lucide-vue-next'
import { products, categories } from '@/data/products'
import CTASection from '@/components/sections/CTASection.vue'

const selectedCategory = ref('all')

const filteredProducts = computed(() => {
  if (selectedCategory.value === 'all') {
    return products
  }
  return products.filter(p => p.category === selectedCategory.value)
})
</script>

<style scoped>
.produk-page {
  padding-top: 80px;
  position: relative;
  overflow: hidden;
}

.page-decorations {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: -1;
}

.blob {
  position: absolute;
}

.blob-1 {
  width: 600px;
  height: 600px;
  top: -200px;
  right: -200px;
  animation: float 20s ease-in-out infinite;
}

.blob-2 {
  width: 500px;
  height: 500px;
  bottom: 0;
  left: -200px;
  animation: float 25s ease-in-out infinite reverse;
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
  box-shadow: var(--shadow-md);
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
  line-height: 1.7;
}

/* Filter Section */
.filter-section {
  padding: var(--spacing-6) 0;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--neutral-100);
  position: sticky;
  top: 80px;
  z-index: var(--z-sticky);
}

.filter-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-6);
  align-items: center;
}

.filter-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-3);
}

.filter-group label {
  font-weight: var(--font-semibold);
  color: var(--neutral-700);
}

.filter-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
}

.filter-btn {
  padding: var(--spacing-2) var(--spacing-4);
  background: var(--neutral-100);
  border: none;
  border-radius: var(--radius-full);
  font-family: var(--font-family);
  font-size: var(--font-size-sm);
  font-weight: var(--font-medium);
  color: var(--neutral-600);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.filter-btn:hover {
  background: var(--primary-100);
  color: var(--primary-700);
}

.filter-btn.active {
  background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
  color: white;
  box-shadow: var(--shadow-purple);
}

/* Products Section */
.products-section {
  background: var(--neutral-50);
}

.products-header {
  margin-bottom: var(--spacing-8);
}

.products-count {
  color: var(--neutral-600);
  margin: 0;
}

.product-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-decoration: none;
  cursor: pointer;
}

.product-image {
  position: relative;
  height: 220px;
  background: linear-gradient(135deg, var(--neutral-50), white);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.product-image img {
  max-width: 80%;
  max-height: 180px;
  object-fit: contain;
  transition: transform var(--transition-base);
}

.product-card:hover .product-image img {
  transform: scale(1.1);
}

.product-badge {
  position: absolute;
  top: var(--spacing-3);
  right: var(--spacing-3);
  padding: var(--spacing-1) var(--spacing-3);
  background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
  color: white;
  font-size: var(--font-size-xs);
  font-weight: var(--font-semibold);
  border-radius: var(--radius-full);
}

.product-content {
  padding: var(--spacing-6);
  display: flex;
  flex-direction: column;
  flex: 1;
}

.product-brand {
  font-size: var(--font-size-xs);
  font-weight: var(--font-semibold);
  color: var(--accent-600);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: var(--spacing-2);
}

.product-name {
  font-size: var(--font-size-lg);
  color: var(--neutral-800);
  margin-bottom: var(--spacing-1);
}

.product-tagline {
  color: var(--primary-600);
  font-size: var(--font-size-sm);
  font-weight: var(--font-medium);
  margin-bottom: var(--spacing-3);
}

.product-features {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-4);
  flex: 1;
}

.feature-tag {
  padding: var(--spacing-1) var(--spacing-2);
  background: var(--neutral-100);
  color: var(--neutral-600);
  font-size: var(--font-size-xs);
  border-radius: var(--radius-md);
}

.product-action {
  padding-top: var(--spacing-4);
  border-top: 1px solid var(--neutral-100);
}

.view-detail {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  color: var(--primary-600);
  font-weight: var(--font-semibold);
  font-size: var(--font-size-sm);
  transition: all var(--transition-fast);
}

.product-card:hover .view-detail {
  gap: var(--spacing-3);
  color: var(--primary-700);
}

.no-products {
  text-align: center;
  padding: var(--spacing-16);
  color: var(--neutral-500);
}

.no-products svg {
  margin-bottom: var(--spacing-4);
  opacity: 0.5;
}

.no-products h3 {
  margin-bottom: var(--spacing-2);
  color: var(--neutral-700);
}

/* Info Section */
.info-section {
  background: white;
}

.info-card {
  padding: var(--spacing-8);
  text-align: center;
}

.info-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, var(--primary-500), var(--primary-700));
  color: white;
  border-radius: var(--radius-xl);
  margin-bottom: var(--spacing-6);
}

.info-icon.accent {
  background: linear-gradient(135deg, var(--success), #059669);
}

.info-card h3 {
  margin-bottom: var(--spacing-3);
}

.info-card p {
  color: var(--neutral-600);
  margin-bottom: var(--spacing-6);
  line-height: 1.7;
}

@media (max-width: 768px) {
  .blob-1, .blob-2 {
    display: none;
  }
}
</style>

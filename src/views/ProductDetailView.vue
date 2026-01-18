<template>
  <main class="product-detail-page">
    <!-- Decorative Background -->
    <div class="page-decoration">
      <svg class="blob blob-1" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path fill="rgba(139, 92, 246, 0.1)" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90,-16.3,88.5,-0.9C87,14.5,81.4,29,72.9,41.8C64.4,54.6,53,65.6,39.6,73.3C26.2,81,10.8,85.4,-4.4,83.9C-19.6,82.4,-39.2,75,-53.2,63C-67.2,51,-75.6,34.4,-79.8,16.8C-84,-0.8,-84,-19.4,-77.8,-35C-71.6,-50.6,-59.2,-63.2,-44.8,-70.3C-30.4,-77.4,-14,-79,-0.1,-78.8C13.8,-78.6,27.6,-76.6,44.7,-76.4Z" transform="translate(100 100)" />
      </svg>
      <svg class="blob blob-2" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path fill="rgba(6, 182, 212, 0.08)" d="M39.9,-67.1C52.8,-60.3,65,-51.4,73.2,-39.2C81.4,-27,85.6,-11.5,84.5,3.3C83.4,18.1,77,32.2,67.5,43.4C58,54.6,45.4,62.9,31.8,68.4C18.2,73.9,3.6,76.6,-11.4,75.8C-26.4,75,-41.8,70.7,-54.1,62.1C-66.4,53.5,-75.6,40.6,-80.1,26.1C-84.6,11.6,-84.4,-4.5,-79.8,-18.8C-75.2,-33.1,-66.2,-45.6,-54.4,-53.1C-42.6,-60.6,-28,-63.1,-14.4,-66.6C-0.8,-70.1,11.8,-74.6,25.9,-74.3C40,-74,52.8,-68.9,39.9,-67.1Z" transform="translate(100 100)" />
      </svg>
    </div>

    <div class="container" v-if="product">
      <!-- Breadcrumb -->
      <nav class="breadcrumb">
        <router-link to="/">Beranda</router-link>
        <ChevronRight :size="16" />
        <router-link to="/produk">Produk</router-link>
        <ChevronRight :size="16" />
        <span>{{ product.name }}</span>
      </nav>

      <!-- Product Hero -->
      <section class="product-hero">
        <div class="product-gallery">
          <div class="main-image">
            <img :src="activeImage" :alt="product.name" />
          </div>
          <div class="thumbnail-list" v-if="product.gallery && product.gallery.length > 1">
            <button 
              v-for="(img, index) in product.gallery" 
              :key="index"
              :class="['thumbnail', { active: activeImage === img }]"
              @click="activeImage = img"
            >
              <img :src="img" :alt="`${product.name} - ${index + 1}`" />
            </button>
          </div>
        </div>

        <div class="product-info">
          <span class="product-brand">{{ product.brand }}</span>
          <span class="product-category">{{ product.category }}</span>
          <h1>{{ product.name }}</h1>
          <p class="product-tagline">{{ product.tagline }}</p>
          <p class="product-description">{{ product.description }}</p>

          <!-- Features -->
          <div class="product-features">
            <div v-for="feature in product.features" :key="feature" class="feature-item">
              <CheckCircle :size="18" />
              <span>{{ feature }}</span>
            </div>
          </div>

          <!-- CTA Buttons -->
          <div class="product-actions">
            <a 
              :href="`https://wa.me/6281380926774?text=Halo%20Mutiara%20Hearing%2C%20saya%20tertarik%20dengan%20${encodeURIComponent(product.name)}%20dan%20ingin%20mengetahui%20harga%20serta%20informasi%20lebih%20lanjut`" 
              target="_blank" 
              class="btn btn-whatsapp btn-lg"
            >
              <MessageCircle :size="20" />
              Tanya Harga & Ketersediaan
            </a>
            <a 
              href="https://wa.me/6281380926774?text=Halo%20Mutiara%20Hearing%2C%20saya%20ingin%20booking%20layanan%20home%20visit" 
              target="_blank" 
              class="btn btn-secondary btn-lg"
            >
              <Home :size="20" />
              Booking Home Visit
            </a>
          </div>
        </div>
      </section>

      <!-- Product Details -->
      <section class="product-details section">
        <div class="details-grid">
          <!-- Description -->
          <div class="detail-card">
            <h3>
              <FileText :size="24" />
              Deskripsi Produk
            </h3>
            <div class="detail-content">
              <p v-for="(paragraph, index) in product.longDescription.split('\n\n')" :key="index">
                {{ paragraph }}
              </p>
            </div>
          </div>

          <!-- Specifications -->
          <div class="detail-card specs-card">
            <h3>
              <Settings :size="24" />
              Spesifikasi
            </h3>
            <div class="specs-list">
              <div v-for="(value, key) in product.specs" :key="key" class="spec-item">
                <span class="spec-label">{{ formatSpecLabel(key) }}</span>
                <span class="spec-value">{{ value }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Related Products -->
      <section class="related-products section" v-if="relatedProducts.length > 0">
        <h2 class="section-title">Produk <span class="gradient-text">Terkait</span></h2>
        <p class="section-subtitle">Jelajahi produk lainnya dalam kategori {{ product.category }}</p>

        <div class="related-grid grid grid-3">
          <router-link 
            v-for="related in relatedProducts" 
            :key="related.id" 
            :to="`/produk/${related.slug}`"
            class="related-card card"
          >
            <div class="related-image">
              <img :src="related.image" :alt="related.name" />
            </div>
            <div class="related-content">
              <span class="related-brand">{{ related.brand }}</span>
              <h4>{{ related.name }}</h4>
              <p>{{ related.tagline }}</p>
            </div>
          </router-link>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="product-cta">
        <div class="cta-inner">
          <div class="cta-decoration">
            <svg class="wave-top" viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,50 C360,100 720,0 1080,50 C1260,75 1380,75 1440,50 V100 H0 Z" fill="rgba(255,255,255,0.1)"/>
            </svg>
          </div>
          <div class="cta-content">
            <h2>Tertarik dengan {{ product.name }}?</h2>
            <p>Tim kami siap membantu Anda mendapatkan alat bantu dengar yang tepat sesuai kebutuhan.</p>
            <a 
              :href="`https://wa.me/6281380926774?text=Halo%20Mutiara%20Hearing%2C%20saya%20ingin%20konsultasi%20mengenai%20${encodeURIComponent(product.name)}`" 
              target="_blank" 
              class="btn btn-whatsapp btn-lg"
            >
              <MessageCircle :size="20" />
              Konsultasi Gratis Sekarang
            </a>
          </div>
        </div>
      </section>
    </div>

    <!-- Not Found -->
    <div class="container" v-else>
      <div class="not-found">
        <Package :size="64" />
        <h2>Produk Tidak Ditemukan</h2>
        <p>Maaf, produk yang Anda cari tidak tersedia.</p>
        <router-link to="/produk" class="btn btn-primary">
          Lihat Semua Produk
        </router-link>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { 
  ChevronRight, CheckCircle, MessageCircle, Home, 
  FileText, Settings, Package 
} from 'lucide-vue-next'
import { getProductBySlug, getRelatedProducts } from '@/data/products'

const route = useRoute()

const product = ref(null)
const activeImage = ref('')
const relatedProducts = ref([])

const loadProduct = () => {
  const slug = route.params.slug
  product.value = getProductBySlug(slug)
  
  if (product.value) {
    activeImage.value = product.value.image
    relatedProducts.value = getRelatedProducts(product.value.id, 3)
  }
}

const formatSpecLabel = (key) => {
  const labels = {
    type: 'Tipe',
    battery: 'Baterai',
    channels: 'Channel',
    programs: 'Program',
    warranty: 'Garansi',
    compatibility: 'Kompatibilitas',
    chargingTime: 'Waktu Pengisian',
    input: 'Input'
  }
  return labels[key] || key
}

watch(() => route.params.slug, () => {
  loadProduct()
  window.scrollTo(0, 0)
})

onMounted(() => {
  loadProduct()
})
</script>

<style scoped>
.product-detail-page {
  padding-top: 100px;
  position: relative;
  overflow: hidden;
}

.page-decoration {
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
  bottom: -150px;
  left: -150px;
  animation: float 25s ease-in-out infinite reverse;
}

/* Breadcrumb */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-8);
  font-size: var(--font-size-sm);
  color: var(--neutral-500);
}

.breadcrumb a {
  color: var(--neutral-500);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.breadcrumb a:hover {
  color: var(--primary-600);
}

.breadcrumb span {
  color: var(--neutral-800);
  font-weight: var(--font-medium);
}

/* Product Hero */
.product-hero {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-12);
  align-items: start;
  margin-bottom: var(--spacing-16);
}

@media (min-width: 1024px) {
  .product-hero {
    grid-template-columns: 1fr 1fr;
  }
}

.product-gallery {
  position: sticky;
  top: 100px;
}

.main-image {
  background: linear-gradient(135deg, var(--neutral-50), white);
  border-radius: var(--radius-2xl);
  padding: var(--spacing-8);
  margin-bottom: var(--spacing-4);
  box-shadow: var(--shadow-lg);
}

.main-image img {
  width: 100%;
  max-height: 400px;
  object-fit: contain;
}

.thumbnail-list {
  display: flex;
  gap: var(--spacing-3);
}

.thumbnail {
  width: 80px;
  height: 80px;
  padding: var(--spacing-2);
  background: white;
  border: 2px solid var(--neutral-200);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.thumbnail:hover,
.thumbnail.active {
  border-color: var(--primary-500);
  box-shadow: var(--shadow-purple);
}

/* Product Info */
.product-info {
  display: flex;
  flex-direction: column;
}

.product-brand,
.product-category {
  display: inline-block;
  padding: var(--spacing-1) var(--spacing-3);
  font-size: var(--font-size-xs);
  font-weight: var(--font-semibold);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-radius: var(--radius-full);
  margin-right: var(--spacing-2);
  margin-bottom: var(--spacing-3);
}

.product-brand {
  background: var(--primary-100);
  color: var(--primary-700);
}

.product-category {
  background: var(--accent-100);
  color: var(--accent-700);
}

.product-info h1 {
  font-size: var(--font-size-4xl);
  margin-bottom: var(--spacing-2);
}

.product-tagline {
  font-size: var(--font-size-xl);
  color: var(--primary-600);
  font-weight: var(--font-medium);
  margin-bottom: var(--spacing-4);
}

.product-description {
  color: var(--neutral-600);
  line-height: 1.8;
  margin-bottom: var(--spacing-6);
}

.product-features {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-8);
}

.feature-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-3);
  background: var(--success-light);
  color: var(--success);
  border-radius: var(--radius-lg);
  font-size: var(--font-size-sm);
  font-weight: var(--font-medium);
}

.product-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-4);
}

/* Product Details */
.details-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
}

@media (min-width: 1024px) {
  .details-grid {
    grid-template-columns: 2fr 1fr;
  }
}

.detail-card {
  background: white;
  border-radius: var(--radius-2xl);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-md);
}

.detail-card h3 {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-6);
  color: var(--neutral-800);
}

.detail-card h3 svg {
  color: var(--primary-500);
}

.detail-content p {
  color: var(--neutral-600);
  line-height: 1.8;
}

.specs-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.spec-item {
  display: flex;
  justify-content: space-between;
  padding-bottom: var(--spacing-3);
  border-bottom: 1px solid var(--neutral-100);
}

.spec-label {
  color: var(--neutral-500);
  font-size: var(--font-size-sm);
}

.spec-value {
  color: var(--neutral-800);
  font-weight: var(--font-medium);
  text-align: right;
}

/* Related Products */
.related-products {
  padding-top: var(--spacing-16);
}

.related-grid {
  margin-top: var(--spacing-8);
}

.related-card {
  text-decoration: none;
  display: block;
}

.related-image {
  height: 180px;
  background: linear-gradient(135deg, var(--neutral-50), white);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-4);
}

.related-image img {
  max-width: 80%;
  max-height: 150px;
  object-fit: contain;
}

.related-content {
  padding: var(--spacing-4);
}

.related-brand {
  font-size: var(--font-size-xs);
  color: var(--primary-600);
  font-weight: var(--font-semibold);
  text-transform: uppercase;
}

.related-content h4 {
  font-size: var(--font-size-base);
  color: var(--neutral-800);
  margin: var(--spacing-1) 0;
}

.related-content p {
  font-size: var(--font-size-sm);
  color: var(--neutral-500);
  margin: 0;
}

/* Product CTA */
.product-cta {
  margin-top: var(--spacing-10);
}

.cta-inner {
  position: relative;
  background: linear-gradient(135deg, var(--primary-500), var(--primary-700), var(--accent-600));
  border-radius: var(--radius-3xl);
  padding: var(--spacing-16) var(--spacing-8);
  margin-bottom: var(--spacing-10);
  text-align: center;
  overflow: hidden;
}

.cta-decoration {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.wave-top {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
}

.cta-content {
  position: relative;
  z-index: 1;
}

.cta-content h2 {
  color: white;
  margin-bottom: var(--spacing-4);
}

.cta-content p {
  color: var(--primary-100);
  max-width: 500px;
  margin: 0 auto var(--spacing-8);
}

/* Not Found */
.not-found {
  text-align: center;
  padding: var(--spacing-20) 0;
  color: var(--neutral-500);
}

.not-found svg {
  margin-bottom: var(--spacing-4);
  opacity: 0.5;
}

.not-found h2 {
  margin-bottom: var(--spacing-2);
}

.not-found p {
  margin-bottom: var(--spacing-8);
}

@media (max-width: 768px) {
  .product-features {
    grid-template-columns: 1fr;
  }

  .product-actions {
    flex-direction: column;
  }

  .product-actions .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>

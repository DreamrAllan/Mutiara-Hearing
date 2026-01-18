<template>
  <section class="products-preview section">
    <div class="container">
      <h2 class="section-title">Produk <span class="gradient-text">Unggulan</span></h2>
      <p class="section-subtitle">
        Temukan alat bantu dengar yang tepat untuk kebutuhan Anda dari koleksi terbaik kami
      </p>

      <div class="products-grid">
        <router-link 
          v-for="product in popularProducts" 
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
            <h4 class="product-name">{{ product.name }}</h4>
            <p class="product-tagline">{{ product.tagline }}</p>
            <div class="product-features">
              <span v-for="feature in getThreeFeatures(product.features)" :key="feature" class="feature-tag">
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

      <div class="products-cta">
        <router-link to="/produk" class="btn btn-secondary btn-lg">
          Lihat Semua Produk
          <ArrowRight :size="20" />
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import { products } from '@/data/products'

const popularProducts = computed(() => products.filter(p => p.popular).slice(0, 3))

// Ensure exactly 3 features for equal card heights
const getThreeFeatures = (features) => {
  if (features.length >= 3) return features.slice(0, 3)
  // Pad with empty features if less than 3
  const result = [...features]
  while (result.length < 3) {
    result.push('')
  }
  return result.filter(f => f) // Remove empty
}
</script>

<style scoped>
.products-preview {
  background: white;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-6);
  margin-top: var(--spacing-12);
  align-items: stretch;
}

.product-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-decoration: none;
  cursor: pointer;
  height: 100%;
}

.product-image {
  position: relative;
  height: 200px;
  background: linear-gradient(135deg, var(--neutral-50), white);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.product-image img {
  max-width: 75%;
  max-height: 170px;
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
  padding: var(--spacing-5);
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
  margin-bottom: var(--spacing-1);
}

.product-name {
  font-size: var(--font-size-lg);
  color: var(--neutral-800);
  margin-bottom: var(--spacing-1);
  line-height: 1.3;
}

.product-tagline {
  color: var(--primary-600);
  font-size: var(--font-size-sm);
  font-weight: var(--font-medium);
  margin-bottom: var(--spacing-3);
  line-height: 1.4;
  height: 40px;
  overflow: hidden;
}

.product-features {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-4);
  flex: 1;
  align-content: flex-start;
}

.feature-tag {
  padding: var(--spacing-1) var(--spacing-2);
  background: var(--neutral-100);
  color: var(--neutral-600);
  font-size: var(--font-size-xs);
  border-radius: var(--radius-md);
}

.product-action {
  padding-top: var(--spacing-3);
  border-top: 1px solid var(--neutral-100);
  margin-top: auto;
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

.products-cta {
  text-align: center;
  margin-top: var(--spacing-12);
}

@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .product-tagline {
    height: auto;
  }
}

@media (max-width: 640px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>

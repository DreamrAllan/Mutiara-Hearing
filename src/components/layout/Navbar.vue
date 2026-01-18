<template>
  <header class="navbar-wrapper" :class="{ 'scrolled': isScrolled }">
    <div class="container">
      <nav class="navbar-floating">
        <!-- Logo -->
        <router-link to="/" class="navbar-brand">
          <img src="/images/logo.png" alt="Mutiara Hearing Center" class="navbar-logo" />
        </router-link>

        <!-- Desktop Navigation -->
        <div class="navbar-nav">
          <div class="nav-links">
            <router-link to="/" class="nav-link">
              Beranda
              <span class="nav-indicator"></span>
            </router-link>
            <router-link to="/tentang" class="nav-link">
              Tentang
              <span class="nav-indicator"></span>
            </router-link>
            <router-link to="/produk" class="nav-link">
              Produk
              <span class="nav-indicator"></span>
            </router-link>
            <router-link to="/layanan" class="nav-link">
              Layanan
              <span class="nav-indicator"></span>
            </router-link>
            <router-link to="/kontak" class="nav-link">
              Kontak
              <span class="nav-indicator"></span>
            </router-link>
          </div>
          <a href="https://wa.me/6281380926774" target="_blank" class="btn btn-navbar">
            <MessageCircle :size="18" />
            <span>Hubungi Kami</span>
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <button class="navbar-toggle" @click="toggleMobileMenu" :aria-label="isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'">
          <Menu v-if="!isMobileMenuOpen" :size="24" />
          <X v-else :size="24" />
        </button>
      </nav>
    </div>

    <!-- Mobile Menu Overlay -->
    <div class="mobile-overlay" :class="{ 'active': isMobileMenuOpen }" @click="closeMobileMenu"></div>

    <!-- Mobile Menu Panel -->
    <div class="mobile-menu" :class="{ 'active': isMobileMenuOpen }">
      <div class="mobile-menu-links">
        <router-link to="/" class="mobile-link" @click="closeMobileMenu">Beranda</router-link>
        <router-link to="/tentang" class="mobile-link" @click="closeMobileMenu">Tentang</router-link>
        <router-link to="/produk" class="mobile-link" @click="closeMobileMenu">Produk</router-link>
        <router-link to="/layanan" class="mobile-link" @click="closeMobileMenu">Layanan</router-link>
        <router-link to="/kontak" class="mobile-link" @click="closeMobileMenu">Kontak</router-link>
      </div>
      <a href="https://wa.me/6281380926774" target="_blank" class="btn btn-whatsapp mobile-cta" @click="closeMobileMenu">
        <MessageCircle :size="18" />
        Hubungi Kami
      </a>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Menu, X, MessageCircle } from 'lucide-vue-next'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : ''
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.navbar-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-fixed);
  padding: var(--spacing-3) 0;
  transition: all var(--transition-base);
}

.navbar-wrapper.scrolled {
  padding: var(--spacing-2) 0;
}

.navbar-floating {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-2) var(--spacing-5);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: var(--radius-xl);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.05);
}

.navbar-wrapper.scrolled .navbar-floating {
  background: rgba(255, 255, 255, 0.98);
  box-shadow: 0 4px 30px rgba(139, 92, 246, 0.08);
}

.navbar-brand {
  display: flex;
  align-items: center;
}

.navbar-logo {
  height: 36px;
  width: auto;
}

.navbar-nav {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: var(--spacing-1);
}

.nav-link {
  position: relative;
  padding: var(--spacing-2) var(--spacing-3);
  font-size: var(--font-size-sm);
  font-weight: var(--font-medium);
  color: var(--neutral-700);
  text-decoration: none;
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.nav-link:hover {
  color: var(--primary-600);
  background: var(--primary-50);
}

.nav-indicator {
  position: absolute;
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%) scaleX(0);
  width: 16px;
  height: 2px;
  background: linear-gradient(90deg, var(--accent-400), var(--primary-500));
  border-radius: var(--radius-full);
  transition: transform var(--transition-fast);
}

.nav-link.router-link-active {
  color: var(--primary-600);
}

.nav-link.router-link-active .nav-indicator,
.nav-link:hover .nav-indicator {
  transform: translateX(-50%) scaleX(1);
}

.btn-navbar {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-2) var(--spacing-4);
  margin-left: var(--spacing-3);
  background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
  color: white;
  font-size: var(--font-size-sm);
  font-weight: var(--font-semibold);
  text-decoration: none;
  border-radius: var(--radius-full);
  box-shadow: 0 4px 16px rgba(139, 92, 246, 0.3);
  transition: all var(--transition-base);
}

.btn-navbar:hover {
  background: linear-gradient(135deg, var(--primary-600), var(--primary-700));
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
  color: white;
}

.navbar-toggle {
  display: none;
  padding: var(--spacing-2);
  background: transparent;
  border: none;
  color: var(--neutral-700);
  cursor: pointer;
  z-index: 1001;
}

.mobile-overlay {
  display: none;
}

.mobile-menu {
  display: none;
}

/* Mobile styles */
@media (max-width: 1024px) {
  .navbar-nav {
    display: none;
  }

  .navbar-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .mobile-overlay {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    opacity: 0;
    visibility: hidden;
    transition: all var(--transition-base);
    z-index: 998;
  }

  .mobile-overlay.active {
    opacity: 1;
    visibility: visible;
  }

  .mobile-menu {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: 260px;
    max-width: 80vw;
    padding: var(--spacing-16) var(--spacing-4) var(--spacing-6);
    background: white;
    transform: translateX(100%);
    transition: transform var(--transition-base);
    z-index: 999;
    box-shadow: -4px 0 20px rgba(0, 0, 0, 0.1);
  }

  .mobile-menu.active {
    transform: translateX(0);
  }

  .mobile-menu-links {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-1);
  }

  .mobile-link {
    display: block;
    padding: var(--spacing-3) var(--spacing-4);
    font-size: var(--font-size-base);
    font-weight: var(--font-medium);
    color: var(--neutral-700);
    text-decoration: none;
    border-radius: var(--radius-md);
    transition: all var(--transition-fast);
  }

  .mobile-link:hover,
  .mobile-link.router-link-active {
    background: var(--primary-50);
    color: var(--primary-600);
  }

  .mobile-cta {
    margin-top: var(--spacing-4);
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .navbar-logo {
    height: 32px;
  }

  .navbar-floating {
    padding: var(--spacing-2) var(--spacing-3);
  }
}
</style>

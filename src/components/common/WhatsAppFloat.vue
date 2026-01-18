<template>
  <a 
    href="https://wa.me/6281380926774?text=Halo%20Mutiara%20Hearing%2C%20saya%20ingin%20konsultasi%20tentang%20alat%20bantu%20dengar" 
    target="_blank" 
    class="whatsapp-float"
    aria-label="Chat via WhatsApp"
  >
    <div class="whatsapp-icon">
      <MessageCircle :size="28" />
    </div>
    <span class="whatsapp-text">Chat Kami</span>
  </a>
</template>

<script setup>
import { MessageCircle } from 'lucide-vue-next'
</script>

<style scoped>
.whatsapp-float {
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: var(--z-fixed);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-3) var(--spacing-5);
  background: linear-gradient(135deg, #25d366, #128c7e);
  color: white;
  text-decoration: none;
  border-radius: var(--radius-full);
  box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
  transition: all var(--transition-base);
  animation: pulse-shadow 2s infinite;
}

.whatsapp-float:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 30px rgba(37, 211, 102, 0.5);
  color: white;
}

.whatsapp-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.whatsapp-text {
  font-weight: var(--font-semibold);
  font-size: var(--font-size-sm);
}

@keyframes pulse-shadow {
  0%, 100% {
    box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
  }
  50% {
    box-shadow: 0 4px 30px rgba(37, 211, 102, 0.6);
  }
}

@media (max-width: 768px) {
  .whatsapp-float {
    bottom: 20px;
    right: 20px;
    padding: var(--spacing-3) var(--spacing-4);
  }

  .whatsapp-text {
    display: none;
  }
}
</style>

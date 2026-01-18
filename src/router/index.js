import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView,
        meta: {
            title: 'Mutiara Hearing Center - Alat Bantu Dengar Berkualitas',
            description: 'Pusat alat bantu dengar Intertone & Hansatone dengan layanan home visit di Jabodetabek. Konsultasi gratis!'
        }
    },
    {
        path: '/tentang',
        name: 'tentang',
        component: () => import('../views/TentangView.vue'),
        meta: {
            title: 'Tentang Kami - Mutiara Hearing Center',
            description: 'Kenali lebih dekat Mutiara Hearing Center, pusat alat bantu dengar terpercaya di Jakarta.'
        }
    },
    {
        path: '/produk',
        name: 'produk',
        component: () => import('../views/ProdukView.vue'),
        meta: {
            title: 'Produk Alat Bantu Dengar - Mutiara Hearing Center',
            description: 'Katalog lengkap alat bantu dengar Intertone & Hansatone. BTE, RIE, ITE, CIC tersedia.'
        }
    },
    {
        path: '/layanan',
        name: 'layanan',
        component: () => import('../views/LayananView.vue'),
        meta: {
            title: 'Layanan Home Visit - Mutiara Hearing Center',
            description: 'Layanan home visit alat bantu dengar ke rumah Anda di area Jabodetabek. Konsultasi gratis!'
        }
    },
    {
        path: '/kontak',
        name: 'kontak',
        component: () => import('../views/KontakView.vue'),
        meta: {
            title: 'Hubungi Kami - Mutiara Hearing Center',
            description: 'Hubungi Mutiara Hearing Center untuk konsultasi alat bantu dengar. WhatsApp: 0813-8092-6774'
        }
    },
    {
        path: '/produk/:slug',
        name: 'product-detail',
        component: () => import('../views/ProductDetailView.vue'),
        meta: {
            title: 'Detail Produk - Mutiara Hearing Center',
            description: 'Informasi lengkap produk alat bantu dengar Mutiara Hearing Center'
        }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        } else {
            return { top: 0 }
        }
    }
})

// Update document title on route change
router.beforeEach((to, from, next) => {
    document.title = to.meta.title || 'Mutiara Hearing Center'

    // Update meta description
    const descriptionMeta = document.querySelector('meta[name="description"]')
    if (descriptionMeta) {
        descriptionMeta.setAttribute('content', to.meta.description || '')
    }

    next()
})

export default router

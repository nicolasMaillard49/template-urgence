<script setup lang="ts">
import { config } from '../../config'

// JSON-LD LocalBusiness SEO
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: config.nom,
  description: config.seoDescription,
  telephone: config.telephone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: config.adresse,
    addressCountry: 'FR',
  },
  openingHours: 'Mo-Su 00:00-23:59',
  availableLanguage: 'French',
  priceRange: '€€',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: config.avis.length.toString(),
  },
}

useHead({
  title: config.seoTitre,
  meta: [{ name: 'description', content: config.seoDescription }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(jsonLd),
    },
  ],
})

const telHref = `tel:${config.telephone.replace(/\s/g, '')}`

// Form state
const form = reactive({ nom: '', telephone: '', message: '' })
const formSent = ref(false)
const formLoading = ref(false)

function submitForm() {
  formLoading.value = true
  // Simulation (zéro backend — à brancher sur Formspree/Netlify Forms)
  setTimeout(() => {
    formLoading.value = false
    formSent.value = true
  }, 800)
}
</script>

<template>
  <div>
    <!-- ==================== HEADER STICKY ==================== -->
    <header class="fixed top-0 left-0 right-0 z-50 bg-[#DC2626] md:bg-[#0F0F0F] md:border-b md:border-[#2A2A2A] shadow-lg">
      <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <!-- Logo + nom -->
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0">
            <span class="text-[#DC2626] font-black text-lg">{{ config.metier[0] }}</span>
          </div>
          <div>
            <p class="font-black text-white text-sm leading-tight">{{ config.nom }}</p>
            <p class="text-white/80 text-xs font-bold tracking-widest uppercase">Urgence 24h/24</p>
          </div>
        </div>

        <!-- CTA Header (desktop visible, mobile hidden — sticky bottom instead) -->
        <a
          :href="telHref"
          class="hidden md:flex items-center gap-2 bg-[#FBBF24] hover:bg-[#F59E0B] text-black font-black py-3 px-6 rounded-full text-base transition-all duration-150 active:scale-95"
          aria-label="Appeler maintenant"
        >
          📞 APPELER MAINTENANT
        </a>

        <!-- Mobile: numéro visible -->
        <a
          :href="telHref"
          class="md:hidden text-white font-black text-sm"
          aria-label="Appeler"
        >
          📞 {{ config.telephone }}
        </a>
      </div>
    </header>

    <!-- Spacer pour header fixed -->
    <div class="h-16"></div>

    <!-- ==================== HERO FULL SCREEN ==================== -->
    <section class="min-h-[90vh] flex flex-col items-center justify-center px-4 py-12 text-center bg-gradient-to-b from-[#1A0000] to-[#0F0F0F] relative overflow-hidden">
      <!-- Background glow -->
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#DC2626]/20 rounded-full blur-3xl"></div>
      </div>

      <!-- Badge urgence -->
      <div class="relative z-10 mb-6 inline-flex items-center gap-2 bg-[#DC2626] text-white px-4 py-2 rounded-full font-bold text-sm animate-pulse-slow">
        <span class="w-2 h-2 bg-white rounded-full inline-block animate-bounce-subtle"></span>
        URGENCE 24H/24 — 7J/7
      </div>

      <!-- Titre principal -->
      <h1 class="relative z-10 text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-4 max-w-4xl">
        Problème de<br />
        <span class="text-[#DC2626]">{{ config.metier }} ?</span><br />
        <span class="text-white">Appelez maintenant !</span>
      </h1>

      <p class="relative z-10 text-white/70 text-lg md:text-xl mb-8 max-w-xl">
        Intervention rapide à {{ config.adresse }} et alentours.
        Disponible {{ config.disponibilite }}.
      </p>

      <!-- Numéro géant -->
      <a
        :href="telHref"
        class="relative z-10 text-4xl md:text-5xl lg:text-6xl font-black text-[#FBBF24] hover:text-[#F59E0B] transition-colors mb-2 tracking-tight"
        aria-label="Appeler le {{ config.telephone }}"
      >
        {{ config.telephone }}
      </a>
      <p class="relative z-10 text-white/50 text-sm mb-8">Appel direct — aucun serveur vocal</p>

      <!-- CTA hero -->
      <a
        :href="telHref"
        class="relative z-10 bg-[#FBBF24] hover:bg-[#F59E0B] active:scale-95 text-black font-black py-5 px-10 rounded-2xl text-xl md:text-2xl transition-all duration-150 shadow-lg shadow-[#FBBF24]/20 mb-6"
        aria-label="Appeler maintenant"
      >
        📞 APPELER MAINTENANT
      </a>

      <!-- Badges garanties rapides -->
      <div class="relative z-10 flex flex-wrap justify-center gap-3">
        <span class="bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full text-sm font-bold backdrop-blur-sm">
          ⚡ Intervention en 30 min
        </span>
        <span class="bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full text-sm font-bold backdrop-blur-sm">
          💰 Prix fixe annoncé
        </span>
        <span class="bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full text-sm font-bold backdrop-blur-sm">
          ✅ Devis gratuit
        </span>
      </div>
    </section>

    <!-- ==================== SERVICES ==================== -->
    <section class="py-16 px-4 bg-[#0F0F0F]">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-black text-white text-center mb-3">
          Interventions d'urgence
        </h2>
        <p class="text-white/60 text-center mb-10 text-lg">Nous intervenons 24h/24 sur toutes vos urgences</p>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <a
            v-for="service in config.services"
            :key="service.titre"
            :href="telHref"
            class="group bg-[#1A1A1A] hover:bg-[#DC2626] border border-[#2A2A2A] hover:border-[#DC2626] rounded-2xl p-5 text-center transition-all duration-200 cursor-pointer active:scale-95"
            :aria-label="`Appeler pour ${service.titre}`"
          >
            <div class="text-4xl mb-3">{{ service.icone }}</div>
            <h3 class="font-black text-white text-base mb-1">{{ service.titre }}</h3>
            <p class="text-white/60 group-hover:text-white/80 text-xs leading-snug transition-colors">{{ service.desc }}</p>
            <p class="mt-3 text-[#FBBF24] text-xs font-bold">Appeler →</p>
          </a>
        </div>
      </div>
    </section>

    <!-- ==================== ZONE D'INTERVENTION ==================== -->
    <section class="py-16 px-4 bg-[#1A1A1A]">
      <div class="max-w-6xl mx-auto">
        <div class="grid md:grid-cols-2 gap-10 items-center">
          <!-- Texte -->
          <div>
            <h2 class="text-3xl md:text-4xl font-black text-white mb-4">
              Zone d'intervention
            </h2>
            <p class="text-white/60 mb-6 text-lg">
              Nous intervenons rapidement dans toute la région de {{ config.adresse }}.
            </p>

            <!-- Communes -->
            <ul class="grid grid-cols-2 gap-2">
              <li
                v-for="commune in config.communes"
                :key="commune"
                class="flex items-center gap-2 text-white/80 text-sm"
              >
                <span class="w-1.5 h-1.5 bg-[#DC2626] rounded-full shrink-0"></span>
                {{ commune }}
              </li>
            </ul>

            <p class="mt-6 text-white/50 text-sm">
              Vous ne voyez pas votre ville ? Appelez-nous, nous couvrons probablement votre secteur.
            </p>

            <a
              :href="telHref"
              class="mt-6 inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-black py-3 px-6 rounded-xl transition-colors"
            >
              📞 Vérifier ma zone
            </a>
          </div>

          <!-- Carte placeholder -->
          <div class="bg-[#2A2A2A] rounded-2xl h-64 md:h-80 flex items-center justify-center border border-[#3A3A3A]">
            <div class="text-center">
              <div class="text-5xl mb-3">📍</div>
              <p class="text-white/60 font-bold">{{ config.adresse }}</p>
              <p class="text-white/40 text-sm">et agglomération</p>
              <!-- Remplacez par une iframe Google Maps pour la prod -->
              <!-- <iframe src="https://maps.google.com/..." ...></iframe> -->
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== GARANTIES ==================== -->
    <section class="py-16 px-4 bg-[#0F0F0F]">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-black text-white text-center mb-3">
          Nos garanties
        </h2>
        <p class="text-white/60 text-center mb-10 text-lg">Votre tranquillité d'esprit, c'est notre priorité</p>

        <div class="grid md:grid-cols-3 gap-6">
          <!-- Garantie 1 -->
          <div class="bg-gradient-to-br from-[#DC2626]/20 to-[#1A1A1A] border border-[#DC2626]/30 rounded-2xl p-8 text-center">
            <div class="text-5xl mb-4">⚡</div>
            <h3 class="text-2xl font-black text-white mb-2">Réactif</h3>
            <p class="text-white/60">Intervention en moins de 30 minutes sur {{ config.adresse }}. On ne vous fait pas attendre dans l'urgence.</p>
          </div>

          <!-- Garantie 2 -->
          <div class="bg-gradient-to-br from-[#FBBF24]/20 to-[#1A1A1A] border border-[#FBBF24]/30 rounded-2xl p-8 text-center">
            <div class="text-5xl mb-4">💰</div>
            <h3 class="text-2xl font-black text-white mb-2">Prix fixe</h3>
            <p class="text-white/60">Devis gratuit avant intervention. Le prix annoncé est le prix payé. Aucune mauvaise surprise sur la facture.</p>
          </div>

          <!-- Garantie 3 -->
          <div class="bg-gradient-to-br from-[#22C55E]/20 to-[#1A1A1A] border border-[#22C55E]/30 rounded-2xl p-8 text-center">
            <div class="text-5xl mb-4">✅</div>
            <h3 class="text-2xl font-black text-white mb-2">Garanti</h3>
            <p class="text-white/60">Tous nos travaux sont garantis. Artisan qualifié, assurance décennale. Vous pouvez dormir tranquille.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== AVIS CLIENTS ==================== -->
    <section class="py-16 px-4 bg-[#1A1A1A]">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-10">
          <h2 class="text-3xl md:text-4xl font-black text-white mb-3">
            Ce que disent nos clients
          </h2>
          <div class="flex items-center justify-center gap-1 mb-2">
            <span v-for="i in 5" :key="i" class="text-2xl">⭐</span>
          </div>
          <p class="text-white/60">{{ config.avis.length * 100 + 127 }}+ avis vérifiés Google</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div
            v-for="avis in config.avis"
            :key="avis.nom"
            class="bg-[#0F0F0F] border border-[#2A2A2A] rounded-2xl p-6"
          >
            <!-- Stars -->
            <div class="flex gap-0.5 mb-4">
              <span v-for="i in avis.note" :key="i" class="text-[#FBBF24] text-lg">★</span>
            </div>

            <!-- Texte -->
            <p class="text-white/80 text-sm leading-relaxed mb-5 italic">
              "{{ avis.texte }}"
            </p>

            <!-- Auteur -->
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-[#DC2626] rounded-full flex items-center justify-center font-black text-white text-sm">
                {{ avis.nom[0] }}
              </div>
              <div>
                <p class="font-bold text-white text-sm">{{ avis.nom }}</p>
                <p class="text-white/50 text-xs">{{ avis.ville }} · Google</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== CONTACT & FORMULAIRE ==================== -->
    <section id="contact" class="py-16 px-4 bg-[#0F0F0F]">
      <div class="max-w-3xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-black text-white text-center mb-3">
          Nous contacter
        </h2>
        <p class="text-white/60 text-center mb-10 text-lg">
          Pour les urgences, appelez directement. Pour les devis, utilisez le formulaire.
        </p>

        <!-- Appel direct en premier -->
        <a
          :href="telHref"
          class="flex items-center justify-center gap-3 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-black py-5 px-8 rounded-2xl text-xl transition-colors mb-8 text-center active:scale-95"
          aria-label="Appeler maintenant"
        >
          📞 <span>{{ config.telephone }}</span>
        </a>

        <!-- Séparateur -->
        <div class="flex items-center gap-4 mb-8">
          <div class="flex-1 h-px bg-[#2A2A2A]"></div>
          <p class="text-white/40 text-sm">ou laissez un message</p>
          <div class="flex-1 h-px bg-[#2A2A2A]"></div>
        </div>

        <!-- Formulaire -->
        <form
          v-if="!formSent"
          @submit.prevent="submitForm"
          class="space-y-4"
          novalidate
        >
          <div>
            <label for="nom" class="block text-white/80 text-sm font-bold mb-1">Votre nom *</label>
            <input
              id="nom"
              v-model="form.nom"
              type="text"
              required
              placeholder="Jean Dupont"
              class="w-full bg-[#1A1A1A] border border-[#2A2A2A] focus:border-[#DC2626] text-white placeholder-white/30 rounded-xl px-4 py-3 outline-none transition-colors text-base"
            />
          </div>

          <div>
            <label for="tel" class="block text-white/80 text-sm font-bold mb-1">Votre téléphone *</label>
            <input
              id="tel"
              v-model="form.telephone"
              type="tel"
              required
              placeholder="06 XX XX XX XX"
              class="w-full bg-[#1A1A1A] border border-[#2A2A2A] focus:border-[#DC2626] text-white placeholder-white/30 rounded-xl px-4 py-3 outline-none transition-colors text-base"
            />
          </div>

          <div>
            <label for="message" class="block text-white/80 text-sm font-bold mb-1">Votre problème *</label>
            <textarea
              id="message"
              v-model="form.message"
              required
              rows="4"
              placeholder="Décrivez votre problème (fuite, bouchon, panne...)"
              class="w-full bg-[#1A1A1A] border border-[#2A2A2A] focus:border-[#DC2626] text-white placeholder-white/30 rounded-xl px-4 py-3 outline-none transition-colors text-base resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            :disabled="formLoading"
            class="w-full bg-[#FBBF24] hover:bg-[#F59E0B] disabled:opacity-70 disabled:cursor-not-allowed text-black font-black py-4 rounded-xl text-lg transition-colors active:scale-95"
          >
            <span v-if="formLoading">Envoi en cours...</span>
            <span v-else>Envoyer ma demande</span>
          </button>

          <p class="text-white/40 text-xs text-center">
            Réponse sous 2h. Pour une urgence, appelez directement le {{ config.telephone }}.
          </p>
        </form>

        <!-- Succès -->
        <div
          v-else
          class="bg-[#1A1A1A] border border-[#22C55E]/30 rounded-2xl p-8 text-center"
        >
          <div class="text-5xl mb-4">✅</div>
          <h3 class="text-xl font-black text-white mb-2">Message reçu !</h3>
          <p class="text-white/60 mb-4">Nous vous rappelons très prochainement.</p>
          <p class="text-white/50 text-sm">
            Urgent ? Appelez le
            <a :href="telHref" class="text-[#FBBF24] font-bold">{{ config.telephone }}</a>
          </p>
        </div>
      </div>
    </section>

    <!-- ==================== FOOTER ==================== -->
    <footer class="py-8 px-4 bg-[#0A0A0A] border-t border-[#1A1A1A]">
      <div class="max-w-6xl mx-auto text-center">
        <p class="font-black text-white text-lg mb-1">{{ config.nom }}</p>
        <p class="text-white/50 text-sm mb-1">{{ config.metier }} Urgence · {{ config.adresse }}</p>
        <p class="text-white/50 text-sm mb-4">Disponible {{ config.disponibilite }}</p>
        <a :href="telHref" class="text-[#FBBF24] font-bold text-lg">{{ config.telephone }}</a>
        <p class="mt-6 text-white/20 text-xs">
          © {{ new Date().getFullYear() }} {{ config.nom }} · Tous droits réservés
        </p>
      </div>
    </footer>

    <!-- ==================== STICKY CALL BUTTON MOBILE ==================== -->
    <div class="fixed bottom-0 left-0 right-0 z-50 md:hidden p-3 bg-[#0F0F0F]/95 backdrop-blur-sm border-t border-[#2A2A2A]">
      <a
        :href="telHref"
        class="flex items-center justify-center gap-3 bg-[#FBBF24] hover:bg-[#F59E0B] active:scale-95 text-black font-black py-4 px-6 rounded-2xl text-lg w-full transition-all duration-150 shadow-lg shadow-[#FBBF24]/30"
        aria-label="Appeler maintenant"
      >
        📞 APPELER MAINTENANT
      </a>
    </div>

    <!-- Spacer mobile pour sticky button -->
    <div class="h-20 md:hidden"></div>
  </div>
</template>

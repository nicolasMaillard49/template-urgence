# 🚨 Template Urgence — Site Vitrine Artisan Urgentiste

Template **Nuxt 3 + Vue 3 + TypeScript + TailwindCSS** optimisé pour la **conversion maximale** des artisans urgentistes (plombier, serrurier, électricien).

> **Conçu pour le mobile-first** : l'utilisateur est stressé, cherche depuis son téléphone, veut appeler MAINTENANT.

---

## ⚡ Personnalisation en 5 minutes

**Modifiez uniquement le fichier `config.ts`** à la racine du projet :

```ts
export const config = {
  nom: "Dupont Plomberie",        // ← Votre nom
  metier: "Plombier",             // ← Plombier | Serrurier | Électricien
  telephone: "06 12 34 56 78",    // ← Votre numéro (click-to-call)
  adresse: "Bordeaux",            // ← Votre ville
  disponibilite: "24h/24 - 7j/7", // ← Vos horaires
  couleurAccent: "#DC2626",       // ← Rouge urgence (à ne pas changer)

  communes: ["Bordeaux", "Mérignac", ...], // ← Votre zone
  services: [...],                 // ← Vos 4 services (icône + titre + desc)
  avis: [...],                    // ← Vos 3 avis clients

  seoTitre: "...",                // ← Titre de page optimisé SEO
  seoDescription: "...",          // ← Description meta SEO
}
```

---

## 🚀 Installation & Lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en développement
npm run dev
# → http://localhost:3000

# 3. Builder pour la production
npm run build

# 4. Prévisualiser le build
npm run preview
```

---

## 📱 Fonctionnalités incluses

| Fonctionnalité | Détail |
|---|---|
| **Header sticky** | Logo + "URGENCE 24H/24" + bouton appel desktop |
| **Hero full screen** | Titre percutant + numéro géant + badge 30 min |
| **Services d'urgence** | 4 cartes cliquables → click-to-call |
| **Zone d'intervention** | Carte placeholder + liste communes configurable |
| **Garanties** | 3 badges Réactif / Prix fixe / Garanti |
| **Avis clients** | Style Google avec étoiles |
| **Formulaire contact** | Zéro backend, personnalisable avec Formspree |
| **Sticky CTA mobile** | Bouton jaune permanent en bas de page |
| **Click-to-call** | Sur chaque occurrence du numéro |
| **SEO LocalBusiness** | JSON-LD automatique depuis config.ts |
| **Vercel-ready** | vercel.json inclus |

---

## 🌐 Déploiement sur Vercel

```bash
# Option 1 : Interface Vercel
# → Importer le repo depuis https://vercel.com/new

# Option 2 : CLI Vercel
npm i -g vercel
vercel

# Le vercel.json est déjà configuré.
```

---

## 📧 Formulaire de contact sans backend

Par défaut, le formulaire simule l'envoi (aucun backend). Pour recevoir de vrais messages :

### Option A — Formspree (recommandé, gratuit)
1. Créez un compte sur [formspree.io](https://formspree.io)
2. Créez un formulaire et copiez votre ID
3. Dans `app/pages/index.vue`, modifiez la fonction `submitForm()` :

```ts
async function submitForm() {
  formLoading.value = true
  await fetch('https://formspree.io/f/VOTRE_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  })
  formLoading.value = false
  formSent.value = true
}
```

### Option B — Netlify Forms
Ajoutez `netlify` sur la balise `<form>` et déployez sur Netlify.

---

## 🗺️ Ajouter Google Maps

Dans la section "Zone d'intervention" (`app/pages/index.vue`), remplacez le placeholder par :

```html
<iframe
  src="https://www.google.com/maps/embed?pb=VOTRE_CODE_EMBED"
  width="100%"
  height="100%"
  style="border:0;"
  allowfullscreen=""
  loading="lazy"
  class="rounded-2xl"
></iframe>
```

---

## 🎨 Personnaliser les couleurs

Les couleurs sont dans `tailwind.config.ts`. Pour changer l'accent :

```ts
colors: {
  urgence: {
    red: '#DC2626',       // Couleur principale (rouge urgence)
    yellow: '#FBBF24',    // CTA call-to-action
    black: '#0F0F0F',     // Fond principal
  }
}
```

> ⚠️ **Conseil** : Le rouge et le jaune sont optimisés psychologiquement pour l'urgence. Ne les changez pas sans raison.

---

## 📂 Structure du projet

```
template-urgence/
├── config.ts              ← 🎯 PERSONNALISEZ ICI
├── nuxt.config.ts         ← Config Nuxt (ne pas modifier)
├── tailwind.config.ts     ← Tokens design (couleurs, etc.)
├── package.json
├── vercel.json            ← Déploiement Vercel
├── .env.example
├── .gitignore
└── app/
    ├── app.vue            ← Layout racine
    └── pages/
        └── index.vue      ← Page unique (toutes les sections)
```

---

## 📊 Optimisation SEO incluse

- **Title** dynamique depuis `config.seoTitre`
- **Meta description** depuis `config.seoDescription`
- **JSON-LD LocalBusiness** automatique (nom, téléphone, adresse, horaires, avis)
- **Theme-color** rouge pour mobile Chrome
- **Open Graph** basique pour partage réseaux sociaux

Pour aller plus loin, ajoutez votre localité dans les mots-clés : "plombier urgence [ville]", "serrurier 24h [ville]", etc.

---

## 💡 Tips conversion

1. **Le numéro doit être partout** — chaque section doit permettre d'appeler
2. **"30 minutes"** est plus fort que "rapidement" — soyez spécifique
3. **Les avis authentiques convertissent** — utilisez de vrais témoignages avec villes
4. **Le rouge = danger = urgence** — ne l'adoucissez pas
5. **Mobile first** — 80%+ de vos visiteurs sont sur mobile

---

*Template créé avec ❤️ pour les artisans urgentistes français.*

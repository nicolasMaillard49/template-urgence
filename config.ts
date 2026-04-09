// ============================================================
// CONFIG — Personnalisez UNIQUEMENT ce fichier pour adapter
// le template à votre activité.
// ============================================================

export const config = {
  // 🏠 Informations de l'artisan
  nom: "Dupont Plomberie",
  metier: "Plombier",            // Plombier | Serrurier | Électricien
  telephone: "06 XX XX XX XX",
  adresse: "Bordeaux",
  disponibilite: "24h/24 - 7j/7",
  urgence: true,
  couleurAccent: "#DC2626",      // Rouge urgence par défaut

  // 📍 Zone d'intervention (liste de communes)
  communes: [
    "Bordeaux",
    "Mérignac",
    "Pessac",
    "Talence",
    "Bègles",
    "Villenave-d'Ornon",
    "Le Bouscat",
    "Bruges",
    "Eysines",
    "Gradignan",
  ],

  // 🛠️ Services proposés (max 4 pour mobile)
  services: [
    { icone: "🚿", titre: "Fuite d'eau", desc: "Détection et réparation immédiate" },
    { icone: "🚽", titre: "Bouchon", desc: "Débouchage rapide toute canalisation" },
    { icone: "🔥", titre: "Chaudière", desc: "Panne / entretien / remplacement" },
    { icone: "⚠️", titre: "Fuite gaz", desc: "Urgence absolue — intervention 30 min" },
  ],

  // ⭐ Avis clients
  avis: [
    {
      nom: "Sophie M.",
      ville: "Bordeaux",
      note: 5,
      texte: "Intervention en 25 minutes pour une fuite sous l'évier. Très professionnel, prix annoncé respecté.",
    },
    {
      nom: "Thomas R.",
      ville: "Mérignac",
      note: 5,
      texte: "Appelé à 23h pour une urgence, présent en moins de 30 minutes. Je recommande vivement !",
    },
    {
      nom: "Marie-Claire D.",
      ville: "Pessac",
      note: 5,
      texte: "Travail soigné, devis clair avant intervention. Pas de mauvaise surprise sur la facture.",
    },
  ],

  // 🔍 SEO
  seoTitre: "Plombier Urgence Bordeaux - Intervention 30 min 24h/24",
  seoDescription: "Plombier d'urgence disponible 24h/24 à Bordeaux et alentours. Fuite, bouchon, panne — intervention garantie en 30 minutes. Appelez maintenant !",

  // 📧 Formulaire de contact (email de réception)
  emailContact: "contact@dupont-plomberie.fr",
}

// Types
export type Config = typeof config

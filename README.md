# DevisExpress

Micro-SaaS de création et gestion de devis pour freelances, construit avec Next.js 15 (App Router), TypeScript, Tailwind CSS et Supabase.

## Démarrage

1. Copiez `.env.example` vers `.env.local` puis renseignez les deux variables Supabase.
2. Dans le SQL Editor de votre projet Supabase, exécutez `supabase/schema.sql`.
3. Dans **Authentication > URL Configuration**, ajoutez l’URL locale et votre URL de production aux redirections autorisées. Si la confirmation e-mail est activée, l’utilisateur devra valider son e-mail avant sa première connexion.
4. Installez les dépendances puis lancez le serveur de développement avec votre gestionnaire de paquets habituel.

## Fonctionnalités

- Page commerciale responsive avec offres Gratuit et Pro.
- Inscription et connexion e-mail/mot de passe avec Supabase Auth.
- Routes `/dashboard` protégées par middleware et vérification serveur.
- Devis privés grâce aux politiques Row Level Security Supabase.
- Création de devis avec calcul de TVA à 20 %, suivi des statuts, suppression et aperçu imprimable/PDF.

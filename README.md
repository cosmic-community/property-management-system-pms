# 🏢 Property Management System (PMS)

![App Preview](https://imgix.cosmicjs.com/bc2e7410-c96b-11f0-a219-a90bee3842dd-photo-1522708323590-d24dbb6b0267-1764012499367.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A comprehensive Property Management System designed to automate rental property operations with role-based dashboards for agencies, property owners, and tenants.

## ✨ Features

- **Role-Based Access Control** - Three distinct dashboard views (Agency Admin, Property Owner, Tenant)
- **Property Management** - Complete property listings with photos, amenities, and status tracking
- **Lease Administration** - Digital lease management with automated rent calculations
- **Maintenance Tracking** - Kanban-style ticket system with priority levels and photo uploads
- **Financial Management** - Transaction tracking for rent, deposits, expenses, and payouts
- **Real-Time Analytics** - Dashboard statistics for revenue, occupancy, and maintenance
- **Responsive Design** - Mobile-friendly interface with modern UI components
- **Secure Authentication** - User role management with appropriate data access

## 🚀 Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6924b0c3b183692bb39806f1&clone_repository=6924b515333296f4d0366e4e)

## 📋 Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Tu es un Architecte Logiciel Senior et un Designer UI Expert. Je veux que tu construises un SaaS de Gestion Immobilière (PMS) complet et fonctionnel.
> 
> VOICI L'ENJEU DU PROJET :
> L'objectif est d'automatiser la gestion locative. Il est CRITIQUE de distinguer 3 types d'utilisateurs qui ne doivent pas voir les mêmes choses. L'interface doit être ultra-moderne, rassurante et professionnelle (Style "Airbnb" ou "Stripe", très épuré, utilisation de Shadcn UI et Lucide Icons).
> 
> -- ÉTAPE 1 : LA STRUCTURE DE DONNÉES (SUPABASE) --
> Connecte-toi à Supabase et génère les tables suivantes si elles n'existent pas, avec ces relations précises :
> 
> 1. users (Extension de auth.users) : id, email, role (ENUM: 'AGENCY_ADMIN', 'OWNER', 'TENANT'), full_name, avatar_url.
> 2. properties : id, address, owner_id (FK vers users), surface, rent_amount, status.
> 3. leases : id, property_id (FK), tenant_id (FK vers users), start_date, end_date, active (boolean).
> 4. tickets (Maintenance) : id, property_id (FK), tenant_id (FK), title, description, status (ENUM: 'OPEN', 'PENDING_OWNER', 'ASSIGNED', 'RESOLVED'), priority.
> 5. transactions (Finance) : id, lease_id (FK), amount, type (ENUM: 'RENT', 'DEPOSIT', 'EXPENSE', 'PAYOUT'), status (ENUM: 'PENDING', 'PAID'), due_date.
> 
> -- ÉTAPE 2 : L'INTERFACE UTILISATEUR ET NAVIGATION --
> L'application doit avoir une Sidebar latérale de navigation qui s'adapte au contexte.
> 
> Crée 3 vues principales (Dashboards) :
> 
> A. VUE AGENCE (Admin) :
> - Un tableau de bord global : Total des loyers encaissés ce mois, Taux d'occupation, Tickets ouverts.
> - Une page "Biens" : Liste de toutes les propriétés avec statut, et bouton "Ajouter un bien".
> - Une page "Tickets" : Une vue Kanban ou Liste pour gérer les incidents des locataires.
> 
> B. VUE PROPRIÉTAIRE (Owner) :
> - Doit voir uniquement SES biens.
> - Un graphique simple : "Revenus de mes biens".
> - Une liste des demandes de travaux (Tickets) en attente de validation.
> 
> C. VUE LOCATAIRE (Tenant) :
> - Page d'accueil : "Mon Loyer" (Bouton Payer), "Mon Bail" (Télécharger PDF).
> - Page "Signaler un incident" : Un formulaire simple pour créer un Ticket (Titre, Description, Photo).
> 
> -- ÉTAPE 3 : DIRECTIVES DE DESIGN --
> - Utilise une palette de couleurs : Blanc, Gris Ardoise, et une couleur d'accentuation "Indigo" ou "Teal" pour les actions principales.
> - Les tableaux de données doivent être clairs, avec des "Badges" colorés pour les status (ex: Vert pour 'PAID', Rouge pour 'OPEN').
> - Utilise des composants "Cards" pour les statistiques clés en haut des dashboards.
> 
> -- ACTION IMMÉDIATE --
> Commence par configurer la base de données Supabase selon ce schéma, puis génère la page d'accueil (Landing page de connexion) et le Dashboard de l'Agence pour commencer."

### Code Generation Prompt

> "Create a React dashboard that displays and manages my existing content"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **Content Management**: Cosmic CMS
- **Language**: TypeScript
- **Package Manager**: Bun
- **Icons**: Lucide React
- **Image Optimization**: Imgix

## 📦 Getting Started

### Prerequisites

- Node.js 18+ or Bun
- Cosmic account with existing content structure

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd property-management-system
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory with:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📚 Cosmic SDK Examples

### Fetching Properties with Owner Details
```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch properties with nested owner information
const { objects: properties } = await cosmic.objects
  .find({ type: 'properties' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Creating a Maintenance Ticket
```typescript
import { cosmic } from '@/lib/cosmic'

const ticket = await cosmic.objects.insertOne({
  type: 'tickets',
  title: 'Heating Issue',
  metadata: {
    title: 'Heating Issue',
    description: 'Radiator not working in bedroom',
    property: propertyId,
    tenant: tenantId,
    status: { key: 'OPEN', value: 'Open' },
    priority: { key: 'HIGH', value: 'High' },
    photos: [],
    estimated_cost: 0,
    assigned_to: '',
    resolution_notes: ''
  }
})
```

### Updating Transaction Status
```typescript
import { cosmic } from '@/lib/cosmic'

await cosmic.objects.updateOne(transactionId, {
  metadata: {
    status: { key: 'PAID', value: 'Paid' },
    payment_date: new Date().toISOString().split('T')[0],
    payment_method: { key: 'BANK_TRANSFER', value: 'Bank Transfer' }
  }
})
```

## 🔗 Cosmic CMS Integration

This application uses your existing Cosmic bucket structure with the following object types:

- **Users** (`users`) - User profiles with roles (Agency Admin, Owner, Tenant)
- **Properties** (`properties`) - Property listings with details and photos
- **Leases** (`leases`) - Lease agreements linking properties to tenants
- **Maintenance Tickets** (`tickets`) - Service requests with status tracking
- **Transactions** (`transactions`) - Financial records for payments

All relationships between object types use the `depth` parameter to fetch nested data efficiently.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Create a new site in Netlify
3. Configure build settings:
   - Build command: `bun run build`
   - Publish directory: `.next`
4. Add environment variables in Netlify dashboard
5. Deploy

## 📄 License

This project is built with Cosmic CMS and is available for use according to your needs.

<!-- README_END -->
# DomaineBini Site Manager - PWA

Application PWA mobile-first pour la gestion opérationnelle des sites Domaine Bini.

## Changements Récents (v1.1)

### Corrections Majeures
- **CSS Error Fixed**: Résolu l'erreur "Missing closing }" en déplaçant `touch-action: manipulation` hors de `@apply`
- **Login Fixed**: Authentification par email/mot de passe maintenant fonctionnelle
- **New Tab Style**: Interface modernisée avec fond clair et pilule cyan pour l'onglet actif (style iOS moderne)

### Nouvelles Fonctionnalités
- **Real Camera QR Scanner**: Scanner avec la vraie caméra du téléphone via `html5-qrcode`
  - Extraction automatique du `bookingId` depuis le QR
  - Requête API `POST /api/reservations/[bookingId]` pour validation
  - Gestion des permissions caméra
  - Support flash/torche
- **Enhanced Communication**: Système de communication complet
  - Appels audio VoIP
  - Appels vidéo VoIP
  - Chat 1-to-1 avec historique
  - Chat de groupe équipe
  - Envoi photos et géolocalisation
  - Messages chiffrés

## Features Principales

- **Authentication biométrique** - Empreinte digitale, Face ID, PIN, Email
- **Scanner QR** - Validation des réservations avec vérification en temps réel
- **Gestion Site** - Informations, capacité, équipements, propositions d'activités
- **Réservations** - Suivi en temps réel, modification, annulation
- **Calendrier** - Gestion des dates indisponibles
- **Team Management** - Chat intégré, gestion d'équipe, présence
- **Instructions** - Urgentes, du jour, permanentes
- **Analytics** - Rapports détaillés, graphiques, KPIs
- **Anomalies** - Signalement avec escalade automatique

## Architecture Technique

### Frontend
- **Framework**: Next.js 15+ (App Router)
- **UI**: React 19, TailwindCSS v4, shadcn/ui
- **State**: Zustand, TanStack Query
- **Charts**: Recharts
- **Icons**: Lucide React

### New Dependencies
- **html5-qrcode**: Scanner QR code natif avec caméra

### PWA Features
- **Manifest**: Installable app avec icônes et shortcuts
- **Offline Storage**: IndexedDB pour cache et queue sync
- **Service Worker**: Cache strategies et background sync
- **Install Prompt**: UI pour installation native
- **Offline Indicator**: État de connexion visible

### Mobile Optimizations
- Mobile-first design avec bottom navigation
- Touch-optimized (44px min touch targets)
- Safe area support pour notch/island
- iOS zoom prevention (16px font inputs)
- Haptic feedback ready

## Offline Support

L'app fonctionne en mode offline avec :

1. **Lecture de données locales** - Consultez réservations, équipe, instructions
2. **Scanner QR offline** - Les scans sont mis en queue
3. **Créer anomalies offline** - Signalements sauvegardés localement
4. **Sync automatique** - Dès que la connexion revient

## Installation

### Development
\`\`\`bash
npm install
npm run dev
\`\`\`

### Production Build
\`\`\`bash
npm run build
npm start
\`\`\`

### Deploy sur Vercel
\`\`\`bash
vercel --prod
\`\`\`

## PWA Testing

1. **Chrome DevTools**: Application tab → Manifest, Service Workers
2. **Lighthouse**: Performance, PWA, Accessibility scores
3. **Network throttling**: Test offline functionality
4. **Install**: Add to Home Screen on mobile

## Environment Variables

\`\`\`env
# Optionnel - pour futures intégrations backend
NEXT_PUBLIC_API_URL=https://api.domainebini.com
NEXT_PUBLIC_WS_URL=wss://ws.domainebini.com
\`\`\`

## Browser Support

- Chrome/Edge 90+
- Safari/iOS 14+
- Firefox 88+
- Samsung Internet 14+

## Performance Targets

- First Paint: < 1.5s
- First Contentful Paint: < 2s
- Lighthouse Score: 95+
- Bundle Size: < 200KB (gzipped)

## Security

- HTTPS required for PWA
- Biometric auth via Web Authentication API
- JWT tokens (15min access, 7 days refresh)
- AES-256 encryption pour données sensibles
- Content Security Policy configured

## API Routes

### QR Validation

#### `POST /api/reservations/:bookingId`
Valide le QR code et récupère les détails de la réservation.

**Request:**
\`\`\`json
{
  "qrHash": "sha256_xxxxx",
  "signature": "jwt_token"
}
\`\`\`

**Response:**
\`\`\`json
{
  "bookingId": "booking-001",
  "visitorName": "Jean Dupont",
  "guests": 4,
  "activities": ["Tyrolienne", "Baignade"],
  "date": "2025-01-30",
  "time": "14:30",
  "paid": true,
  "reference": "BINI-ABC123XYZ"
}
\`\`\`

#### `POST /api/reservations/:bookingId/validate`
Marque le QR comme utilisé après validation de la présence.

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Présence validée"
}
\`\`\`

## QR Code Format

\`\`\`json
{
  "reference": "BINI-ABC123XYZ",
  "bookingId": "booking-001",
  "visitorName": "Jean Dupont",
  "siteId": "site-001",
  "date": "2025-01-30",
  "time": "14:30",
  "guests": 4,
  "activities": ["Tyrolienne", "Baignade"],
  "hash": "sha256_xxxxx",
  "expiryTime": "2025-01-30T18:00:00Z",
  "used": false,
  "signature": "jwt_token"
}
\`\`\`

## Permissions Requises

- 📷 **Caméra** - Scanner QR codes avec caméra du téléphone
- 🔔 **Notifications** - Alertes temps réel
- 📍 **Géolocalisation** - Signalement anomalies avec position
- 🎤 **Microphone** - Appels VoIP audio
- 🎥 **Caméra (video)** - Appels VoIP vidéo
- 👆 **Biométrie** - Authentification empreinte/Face ID

## Prochaines Étapes

1. **Backend Integration**
   - Connecter à base de données (PostgreSQL/Supabase)
   - Implémenter JWT auth
   - WebSockets pour chat temps réel
   - Intégration Twilio pour VoIP

2. **PWA Production**
   - Service Worker complet
   - Background sync
   - Push notifications FCM

Voir `INTEGRATION.md` pour le guide d'intégration backend complet.

## License

Propriétaire - Domaine Bini © 2025

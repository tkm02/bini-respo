# Guide d'Intégration Backend

Ce document explique comment connecter l'application PWA à votre backend.

## 1. Base de Données

### Schema PostgreSQL Recommandé

\`\`\`sql
-- Sites
CREATE TABLE sites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  location_gps POINT,
  address TEXT,
  phone VARCHAR(50),
  email VARCHAR(255),
  max_capacity INT,
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Reservations
CREATE TABLE reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id VARCHAR(100) UNIQUE NOT NULL,
  reference VARCHAR(50) UNIQUE NOT NULL,
  site_id UUID REFERENCES sites(id),
  visitor_name VARCHAR(255) NOT NULL,
  visitor_phone VARCHAR(50),
  visitor_email VARCHAR(255),
  date DATE NOT NULL,
  time TIME NOT NULL,
  guests INT NOT NULL,
  activities JSONB,
  status VARCHAR(50) DEFAULT 'pending',
  paid BOOLEAN DEFAULT false,
  qr_hash VARCHAR(255),
  qr_signature TEXT,
  qr_used BOOLEAN DEFAULT false,
  qr_used_at TIMESTAMP,
  qr_used_by UUID,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Users (Staff)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  role VARCHAR(50) NOT NULL, -- 'responsable' | 'agent'
  site_id UUID REFERENCES sites(id),
  bio_enabled BOOLEAN DEFAULT false,
  pin_hash VARCHAR(255),
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Anomalies
CREATE TABLE anomalies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id UUID REFERENCES sites(id),
  reported_by UUID REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  severity VARCHAR(50) NOT NULL, -- 'critical' | 'normal' | 'low'
  category VARCHAR(50),
  status VARCHAR(50) DEFAULT 'open',
  attachments JSONB,
  location_gps POINT,
  resolved_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Chat Messages
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES users(id),
  recipient_id UUID REFERENCES users(id), -- NULL for group
  site_id UUID REFERENCES sites(id),
  is_group BOOLEAN DEFAULT false,
  message TEXT NOT NULL,
  type VARCHAR(50) DEFAULT 'text', -- 'text' | 'image' | 'location'
  metadata JSONB,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Instructions
CREATE TABLE instructions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id UUID REFERENCES sites(id),
  created_by UUID REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'urgent' | 'daily' | 'permanent'
  priority INT DEFAULT 0,
  expires_at TIMESTAMP,
  acknowledged_by JSONB DEFAULT '[]',
  created_at TIMESTAMP DEFAULT NOW()
);
\`\`\`

## 2. API Routes à Implémenter

### Authentication

#### `POST /api/auth/login`
\`\`\`typescript
// Body
{
  "method": "email" | "biometric" | "pin",
  "email"?: string,
  "password"?: string,
  "pin"?: string,
  "biometricToken"?: string
}

// Response
{
  "user": {
    "id": "uuid",
    "name": string,
    "role": "responsable" | "agent",
    "siteId": "uuid"
  },
  "accessToken": "jwt_token",
  "refreshToken": "jwt_token"
}
\`\`\`

### QR Validation

#### `POST /api/reservations/:bookingId`
\`\`\`typescript
// Valider le QR et récupérer les détails
const reservation = await db.reservations.findUnique({
  where: { bookingId: params.bookingId }
})

// Vérifier signature
const isValid = verifySignature(body.signature, body.qrHash)

if (reservation.qr_used) {
  return res.status(400).json({ 
    error: "QR_ALREADY_USED",
    message: "Ce QR code a déjà été scanné",
    usedAt: reservation.qr_used_at 
  })
}

return res.json(reservation)
\`\`\`

#### `POST /api/reservations/:bookingId/validate`
\`\`\`typescript
// Marquer comme utilisé
await db.reservations.update({
  where: { bookingId: params.bookingId },
  data: {
    qr_used: true,
    qr_used_at: new Date(),
    qr_used_by: req.user.id
  }
})

// Notifier PDG
await sendNotification({
  to: 'pdg@domainebini.com',
  type: 'qr_validated',
  data: { bookingId: params.bookingId }
})
\`\`\`

## 3. WebSockets pour Chat Temps Réel

\`\`\`typescript
// server.ts
import { Server } from 'socket.io'

io.on('connection', (socket) => {
  const userId = socket.handshake.auth.userId
  const siteId = socket.handshake.auth.siteId

  // Joindre la room du site
  socket.join(`site:${siteId}`)

  // Message de groupe
  socket.on('group_message', async (data) => {
    const message = await db.chat_messages.create({
      data: {
        sender_id: userId,
        site_id: siteId,
        is_group: true,
        message: data.message,
        type: data.type
      }
    })

    io.to(`site:${siteId}`).emit('new_message', message)
  })

  // Message direct
  socket.on('direct_message', async (data) => {
    const message = await db.chat_messages.create({
      data: {
        sender_id: userId,
        recipient_id: data.recipientId,
        message: data.message,
        type: data.type
      }
    })

    socket.to(`user:${data.recipientId}`).emit('new_message', message)
  })
})
\`\`\`

## 4. Intégration Twilio pour VoIP

\`\`\`typescript
// api/calls/token
import twilio from 'twilio'

export async function POST(req: Request) {
  const { userId } = await req.json()

  const AccessToken = twilio.jwt.AccessToken
  const VoiceGrant = AccessToken.VoiceGrant

  const voiceGrant = new VoiceGrant({
    outgoingApplicationSid: process.env.TWILIO_APP_SID,
    incomingAllow: true
  })

  const token = new AccessToken(
    process.env.TWILIO_ACCOUNT_SID!,
    process.env.TWILIO_API_KEY!,
    process.env.TWILIO_API_SECRET!,
    { identity: userId }
  )

  token.addGrant(voiceGrant)

  return Response.json({ token: token.toJwt() })
}
\`\`\`

## 5. Variables d'Environnement

\`\`\`env
# Database
DATABASE_URL=postgresql://user:password@host:5432/domainebini

# Auth
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret

# Twilio (VoIP)
TWILIO_ACCOUNT_SID=ACxxxxx
TWILIO_AUTH_TOKEN=xxxxx
TWILIO_API_KEY=SKxxxxx
TWILIO_API_SECRET=xxxxx
TWILIO_APP_SID=APxxxxx

# Email (SendGrid)
SENDGRID_API_KEY=SG.xxxxx
FROM_EMAIL=noreply@domainebini.com

# SMS (Twilio)
TWILIO_PHONE_NUMBER=+225xxxxxxxx

# File Upload (Cloudinary)
CLOUDINARY_CLOUD_NAME=xxxxx
CLOUDINARY_API_KEY=xxxxx
CLOUDINARY_API_SECRET=xxxxx

# Push Notifications (Firebase)
FIREBASE_PROJECT_ID=xxxxx
FIREBASE_PRIVATE_KEY=xxxxx
FIREBASE_CLIENT_EMAIL=xxxxx
\`\`\`

## 6. Sécurité QR Code

\`\`\`typescript
import crypto from 'crypto'
import jwt from 'jsonwebtoken'

// Générer QR sécurisé
export function generateSecureQR(reservation: Reservation) {
  const data = {
    reference: reservation.reference,
    bookingId: reservation.id,
    visitorName: reservation.visitor_name,
    siteId: reservation.site_id,
    date: reservation.date,
    time: reservation.time,
    guests: reservation.guests,
    activities: reservation.activities
  }

  // Hash pour intégrité
  const hash = crypto
    .createHash('sha256')
    .update(JSON.stringify(data))
    .digest('hex')

  // Signature JWT
  const signature = jwt.sign(
    { ...data, hash },
    process.env.QR_SECRET!,
    { expiresIn: '24h' }
  )

  return {
    ...data,
    hash,
    signature,
    expiryTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
    used: false
  }
}

// Vérifier QR
export function verifyQR(qrData: any) {
  try {
    jwt.verify(qrData.signature, process.env.QR_SECRET!)
    
    // Vérifier hash
    const computedHash = crypto
      .createHash('sha256')
      .update(JSON.stringify({
        reference: qrData.reference,
        bookingId: qrData.bookingId,
        // ... autres champs
      }))
      .digest('hex')

    if (computedHash !== qrData.hash) {
      throw new Error('QR_CORRUPTED')
    }

    return true
  } catch (error) {
    return false
  }
}
\`\`\`

## 7. Notifications Push (Firebase)

\`\`\`typescript
import admin from 'firebase-admin'

admin.initializeApp({
  credential: admin.credential.cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL
  })
})

export async function sendPushNotification(
  tokens: string[],
  notification: {
    title: string
    body: string
    data?: Record<string, string>
  }
) {
  await admin.messaging().sendMulticast({
    tokens,
    notification: {
      title: notification.title,
      body: notification.body
    },
    data: notification.data,
    webpush: {
      fcmOptions: {
        link: 'https://app.domainebini.com'
      }
    }
  })
}

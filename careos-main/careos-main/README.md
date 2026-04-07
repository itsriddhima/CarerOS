# CarerOS 💙
### The AI Operating System for India's 10 Million Invisible Caregivers

![CarerOS](https://img.shields.io/badge/Status-Hackathon%20MVP-blue) ![Platform](https://img.shields.io/badge/Platform-Web%20%2B%20WhatsApp-00d4ff) ![License](https://img.shields.io/badge/License-MIT-green)

---

## 🚀 Features
// deployment trigger
### AI Daily Care Protocols
Generates personalized daily checklists using condition-specific templates (Stroke, Dementia, Cancer). Caregivers can check off treatments, medication, and physiotherapy tasks daily.

### Energy Check (Burnout Survey)
A weekly continuous scoring system assessing caregiver exhaustion levels using a scientifically backed 5-question scale. Triggers dynamic actionable respite advice based on risk scores.

### Emergency Red Flag Escalation
Multi-signal escalation logging for severe symptoms (slurred speech, high BP, etc.). Simulates immediate SMS escalations to the patient's primary clinician.

### Doctor Summaries (Sunday Reports)
Prepares an AI-synthesized, clinician-ready breakdown of the week's patient adherence and caregiver status.

### Community Peer Support
Connect with 10M+ caregivers who understand exactly what you're going through. Read-only, clinician-moderated for safety.

---

## 🎨 Design

**Glassmorphism Dark Mode UI**
- Premium dark-mode aesthetic
- Frosted glass effects with backdrop blur
- Cyan & purple accent gradients
- Micro-animations and hover effects
- Cyber-glow effects on interactive elements

---

## 💻 Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React + Tailwind CSS + Vite |
| **Backend** | Node.js + Express |
| **Database** | Supabase (PostgreSQL + RLS) |
| **AI** | Claude API (Anthropic) |
| **Messaging** | Twilio WhatsApp |
| **Deployment** | Vercel + Railway (₹0 infra) |

---

## 🏃‍♂️ How to Run

### Frontend
```bash
cd frontend
npm install
npm run dev
# Open http://localhost:5173
```

### Backend
```bash
cd backend
npm install
cp .env.example .env  # Add API keys
npm start
# Server runs on http://localhost:3000
```

### API Keys Required
- **Claude API**: Anthropic Console
- **Twilio**: WhatsApp Business API
- **Supabase**: PostgreSQL Database

---

## 🏆 Hackathon Target Criteria

### Target Users
- Adult children caring for parents
- Spouses managing chronic illness
- NGOs with palliative care programs
- Corporate HR with caregiver leave policies

### Core Distribution Moat
Adopted exclusively at the moment of highest-trust: **Hospital Discharge**. Recommended by Clinicians.

### Business Viability
- **B2B Hospitals**: Reduce readmission penalties
- **B2B2C Insurers**: Healthier patient outcomes
- **Always 100% Free for the Caregiver**

---

## 🎯 The 30-Second Pitch

> "Right now, 10 million Indians have become full-time caregivers overnight — because their parent had a stroke, their spouse was diagnosed with cancer, their child needs round-the-clock care. Nobody trained them. Nobody supports them. And 68% of them will burn out within 6 months — taking the patient down with them."
>
> "We built CarerOS — the first AI operating system designed for the caregiver, not the patient. In under 2 minutes a day, CarerOS gives them a doctor-validated daily care plan, detects burnout before it breaks them, escalates emergencies to their doctor in real time, and connects them with 10 million people who understand exactly what they're going through."
>
> **"We don't sell to caregivers — they always use it free. CarerOS is not a healthcare app. It's the missing layer of the Indian healthcare system."**

---

## 📊 Impact Metrics

| Metric | Value |
|--------|-------|
| Target Users | 10M+ Indian caregivers |
| Burnout Rate | 68% within 6 months |
| Readmission Cost | ₹20,000+ per case |
| Platform Cost | ₹0 (free tiers) |
| Competitors | 0 in India |

---

## 🔒 Privacy & Compliance

- DPDP Compliant
- Data stored securely in India
- Explicit consent at intake
- Anonymous community mode available
- Row Level Security (RLS) on all data

---

Made with ❤️ for India's 10 Million Invisible Caregivers

**Track**: Caregiver Support | **Stack**: Claude AI + Supabase + Railway

# Job Circle 🎯

Job Circle is a private, cloud-synced work timeline designed to help individual contributors and managers capture daily updates, turn notes into structured evidence, and generate high-quality summaries for standups and performance reviews.

---

## 🚀 Key Features

- **Fast Daily Capture**: Capture your work via text or **Voice Mode** (integrated audio recording).
- **Calendar-Driven Timeline**: Navigate your work history with ease.
- **Smart Classification**: Tag entries as Wins, Blockers, Learnings, Meetings, or Risks.
- **People & Work Items**: Tag stakeholders and specific projects to your entries for rich context.
- **AI Assistant**: Natural language chat grounded in your own data (RAG-ready).
- **Review Toolkit**: Promote daily wins into major **Accomplishments** and track **Points of Attention**.
- **Professional Exports**: Export your review packet to **Markdown** or **Professional PDF**.
- **Mood & Energy Tracking**: Polished UI to track your daily work-life balance.
- **Offline First**: Work seamlessly without a connection with global **Offline Indicators** and local persistence.
- **Real-time Feedback**: Global toast notification system for all background operations.

---

## 🏗 Architecture (Strict Clean Architecture)

Job Circle is built using a highly decoupled architecture to ensure 100% testability and maintainability.

- **Domain Layer**: Pure business logic containing **Entities**, **Repository Interfaces**, and **Use Cases** (e.g., `AddEntryUseCase`, `SendMessageUseCase`).
- **Data Layer**: Implementation of repositories using **Firebase Firestore**, **Auth**, and **Storage**, along with robust **Mappers**.
- **UI Layer**: Functional components using **React Context** for state management and **Dependency Injection** via a `DependencyProvider`.
- **Shared Layer**: Unified **Theme system**, reusable **Hooks** (e.g., `useVoiceRecorder`), and infrastructure services.

### 📊 App Flow Diagram

```mermaid
graph TD
    A[User] --> B[Login Screen]
    B -->|Authenticated| C{Has Environments?}
    C -->|No| D[Onboarding Screen]
    C -->|Yes| E[Main Tab Navigator]
    
    D -->|Create Env| E
    
    E --> F[Home: Stats & Tips]
    E --> G[Calendar: Timeline & Capture]
    E --> H[Review: Accomplishments]
    E --> I[AI: Chat Assistant]
    
    G -->|Voice/Text| J[AddEntryUseCase]
    J --> K[Firebase Firestore]
    G -->|Promote| L[PromoteEntryUseCase]
    H -->|Export| M[ExportService: PDF/MD]
```

---

## 🧪 Testing Coverage

The project is designed for **100% logic coverage** and robust UI verification.

### Unit Testing (Jest)
- **Framework**: `jest-expo` + `ts-jest`.
- **Scope**: All Domain Use Cases and Logic.
- **Command**: `npm test`

### E2E Testing (Maestro)
- **Coverage**: 10+ comprehensive flows covering:
    - Onboarding & Environment Switching.
    - Rich Entry Capture & Tagging.
    - AI Chat & Range Summaries.
    - PDF/Markdown Export flows.
    - Mood Tracking & Offline state.
- **Command**: `npm run test:e2e`

---

## 🛠 Tech Stack

- **Frontend**: React Native + TypeScript (Expo SDK 54)
- **Navigation**: React Navigation (Bottom Tabs + Native Stack)
- **Backend**: Firebase (Auth, Firestore, Cloud Functions, Storage)
- **Monetization**: RevenueCat
- **Audio**: Expo AV
- **Feedback**: React Native Toast Message
- **Network**: Community NetInfo

---

## 💻 Getting Started

### Prerequisites
- Node.js (v18+)
- Maestro CLI (for E2E tests)
- Expo Go or Native Emulator

### Installation
1. **Clone & Install**:
   ```bash
   git clone https://github.com/edufelip/job-circle.git
   npm install --legacy-peer-deps
   ```

2. **Configure Services**:
   - Add Firebase keys to `src/data/adapters/firebase.ts`.
   - Add RevenueCat keys to `src/ui/context/SubscriptionContext.tsx`.

3. **Run**:
   ```bash
   npm run ios    # or android / web
   ```

---

## 📄 License
Private project. All rights reserved.# JobCycle

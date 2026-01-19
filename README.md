# Tycoonverse

A commercial multiplayer board game with 3D graphics, real-time networking, voice chat, and social features.

## 🎮 Overview

Tycoonverse is a modern take on classic board games, featuring:

- **3D Third-Person Perspective (TPP)** gameplay
- **Real-time multiplayer** with authoritative servers
- **Voice chat** integration
- **Cross-platform** support (PC, Mobile, Web)
- **Social features** including friends, leaderboards, and cosmetics

## 🛠️ Tech Stack

| Layer              | Technology                            |
| ------------------ | ------------------------------------- |
| **Game Client**    | Unity (C#), Universal Render Pipeline |
| **Networking**     | Photon Fusion / Custom UDP Server     |
| **Voice Chat**     | Photon Voice / WebRTC                 |
| **Backend**        | .NET 8, ASP.NET Core                  |
| **Database**       | PostgreSQL, Redis                     |
| **Infrastructure** | Kubernetes, Docker, NGINX             |
| **Auth**           | OAuth 2.0, JWT, PlayFab               |
| **Payments**       | Stripe, Apple/Google IAP              |
| **Analytics**      | GameAnalytics, Amplitude              |
| **CI/CD**          | GitHub Actions, Unity Cloud Build     |

## 📁 Project Structure

```
tycoonverse/
├── client/
│   └── unity/          # Unity game client project
├── server/             # Backend services (.NET)
├── infra/              # Infrastructure as Code (Terraform, K8s)
├── tools/              # Developer scripts and utilities
├── docs/               # Documentation
└── .github/            # CI/CD workflows
```

## 📋 Requirements

### Local Development

- **Unity Hub** (latest)
- **Unity LTS** 2022.3.x or newer
- **VS Code** with recommended extensions
- **.NET SDK 8.0** or newer
- **Docker Desktop** (for local server testing)
- **Node.js 18+** (for tooling scripts)
- **Git** 2.40+

### Optional

- **Blender 3.6+** (for asset pipeline)
- **PostgreSQL 15+** (or use Docker)
- **Redis 7+** (or use Docker)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/tycoonverse.git
cd tycoonverse
```

### 2. Open Unity Project

1. Open **Unity Hub**
2. Click **Add** → **Add project from disk**
3. Navigate to `client/unity` folder
4. Select Unity version **2022.3.x LTS**
5. Open the project

### 3. Run Server Locally

```bash
cd server
dotnet restore
dotnet build
dotnet run --project src/Tycoonverse.Server
```

### 4. Run Server Tests

```bash
cd server
dotnet test
```

### 5. Run with Docker Compose (Full Stack)

```bash
docker-compose up -d
```

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENTS                              │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐         │
│  │   PC    │  │ Mobile  │  │   Web   │  │ Console │         │
│  │ (Unity) │  │ (Unity) │  │ (WebGL) │  │ (Unity) │         │
│  └────┬────┘  └────┬────┘  └────┬────┘  └────┬────┘         │
└───────┼────────────┼────────────┼────────────┼──────────────┘
        │            │            │            │
        └────────────┴─────┬──────┴────────────┘
                           │
                    ┌──────▼──────┐
                    │ Load Balancer│
                    │   (NGINX)    │
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
┌───────▼───────┐  ┌───────▼───────┐  ┌───────▼───────┐
│  Match Server │  │ Lobby/Match-  │  │ Social/Persis-│
│ (Authoritative│  │    maker      │  │  tence API    │
│   Game Logic) │  │   Service     │  │   Service     │
└───────┬───────┘  └───────┬───────┘  └───────┬───────┘
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
┌───────▼───────┐  ┌───────▼───────┐  ┌───────▼───────┐
│  PostgreSQL   │  │     Redis     │  │   S3 / CDN    │
│  (Persistent) │  │   (Session)   │  │   (Assets)    │
└───────────────┘  └───────────────┘  └───────────────┘
```

### Key Components

- **Match Server**: Authoritative game logic, dice RNG, state validation
- **Lobby Service**: Matchmaking, room management, friend codes
- **Social Service**: Accounts, leaderboards, friends, economy
- **Voice Server**: Real-time voice chat (Photon Voice / WebRTC SFU)

## 📊 Development Roadmap

### Phase 1: Core Loop

- [ ] Playable 2D board prototype
- [ ] Basic 3D environment
- [ ] Local multiplayer (same machine)

### Phase 2: Networking

- [ ] Photon integration
- [ ] Authoritative server
- [ ] Matchmaking

### Phase 3: Social & Polish

- [ ] Account system
- [ ] Friends & parties
- [ ] Voice chat
- [ ] Cosmetics

### Phase 4: Launch

- [ ] Leaderboards
- [ ] Monetization
- [ ] Analytics
- [ ] Anti-cheat

## 📖 Documentation

- [Game Design Document](docs/GAME_DESIGN.md)
- [Network Protocol](docs/NETWORK_PROTOCOL.md)
- [API Reference](docs/API_REFERENCE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) for details.

## 🔗 Links

- [Issue Tracker](https://github.com/your-org/tycoonverse/issues)
- [Discord Community](https://discord.gg/tycoonverse)
- [Documentation](https://docs.tycoonverse.com)

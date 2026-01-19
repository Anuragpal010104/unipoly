# Client Unity Project

This folder contains the Unity game client for Tycoonverse.

## Setup

1. Open Unity Hub
2. Click "Add" → "Add project from disk"
3. Select this folder (`client/unity`)
4. Open with Unity 2022.3.x LTS

## Project Structure

```
client/unity/
├── Assets/
│   ├── Scripts/          # C# game scripts
│   │   ├── Core/         # Core systems
│   │   ├── Gameplay/     # Game mechanics
│   │   ├── Network/      # Networking code
│   │   ├── UI/           # UI controllers
│   │   └── Utils/        # Utility classes
│   ├── Prefabs/          # Prefab assets
│   ├── Scenes/           # Game scenes
│   ├── Materials/        # Materials & shaders
│   ├── Textures/         # Texture assets
│   ├── Audio/            # Sound effects & music
│   ├── Animations/       # Animation clips & controllers
│   └── Resources/        # Runtime-loaded assets
├── Packages/             # Package manifest
├── ProjectSettings/      # Unity project settings
└── README.md             # This file
```

## Key Scenes

- `Boot.unity` - Initial loading scene
- `MainMenu.unity` - Main menu
- `Lobby.unity` - Multiplayer lobby
- `Game.unity` - Main gameplay scene

## Dependencies

- Photon Fusion (Networking)
- Photon Voice (Voice chat)
- TextMeshPro (UI text)
- UniTask (Async/await)
- DOTween (Animations)

# Tycoonverse Server

Backend services for the Tycoonverse multiplayer game.

## Projects

- `Tycoonverse.Server` - Main API server
- `Tycoonverse.Server.Tests` - Unit and integration tests
- `Tycoonverse.Core` - Shared domain models and interfaces
- `Tycoonverse.Infrastructure` - Database, caching, external services

## Quick Start

```bash
# Restore dependencies
dotnet restore

# Build
dotnet build

# Run tests
dotnet test

# Run the server
dotnet run --project src/Tycoonverse.Server
```

## Configuration

Create `appsettings.Development.json`:

```json
{
    "ConnectionStrings": {
        "Database": "Host=localhost;Database=tycoonverse;Username=dev;Password=dev",
        "Redis": "localhost:6379"
    },
    "Jwt": {
        "Secret": "your-development-secret-key-min-32-chars",
        "Issuer": "tycoonverse-dev",
        "Audience": "tycoonverse-client"
    }
}
```

## Docker

```bash
# Build image
docker build -t tycoonverse-server .

# Run container
docker run -p 5000:5000 tycoonverse-server
```

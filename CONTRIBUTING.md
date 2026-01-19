# Contributing to Tycoonverse

Thank you for your interest in contributing to Tycoonverse! This document provides guidelines and standards for contributing to the project.

## 📋 Table of Contents

- [Getting Started](#getting-started)
- [Branch Naming](#branch-naming)
- [Commit Messages](#commit-messages)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)

## 🚀 Getting Started

1. Fork the repository
2. Clone your fork locally
3. Set up the development environment (see README.md)
4. Create a new branch for your work
5. Make your changes
6. Submit a pull request

## 🌿 Branch Naming

Use the following prefixes for branch names:

| Prefix      | Purpose                   | Example                       |
| ----------- | ------------------------- | ----------------------------- |
| `feat/`     | New features              | `feat/voice-chat-integration` |
| `fix/`      | Bug fixes                 | `fix/dice-roll-sync-issue`    |
| `chore/`    | Maintenance tasks         | `chore/update-dependencies`   |
| `docs/`     | Documentation updates     | `docs/api-reference`          |
| `refactor/` | Code refactoring          | `refactor/network-manager`    |
| `test/`     | Test additions/updates    | `test/matchmaking-unit-tests` |
| `hotfix/`   | Critical production fixes | `hotfix/auth-token-expiry`    |

### Branch Name Format

```
<prefix>/<short-description>
```

- Use lowercase letters
- Use hyphens to separate words
- Keep it concise but descriptive
- Include ticket number if applicable: `feat/TYC-123-voice-chat`

## 💬 Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Format

```
<type>(<scope>): <subject>

[optional body]

[optional footer(s)]
```

### Types

| Type       | Description                               |
| ---------- | ----------------------------------------- |
| `feat`     | New feature                               |
| `fix`      | Bug fix                                   |
| `docs`     | Documentation changes                     |
| `style`    | Code style (formatting, semicolons, etc.) |
| `refactor` | Code refactoring                          |
| `perf`     | Performance improvements                  |
| `test`     | Adding or updating tests                  |
| `chore`    | Maintenance tasks                         |
| `ci`       | CI/CD changes                             |
| `build`    | Build system changes                      |

### Scopes

| Scope     | Description         |
| --------- | ------------------- |
| `client`  | Unity client code   |
| `server`  | Backend services    |
| `network` | Networking code     |
| `ui`      | User interface      |
| `audio`   | Audio/voice systems |
| `infra`   | Infrastructure      |
| `tools`   | Developer tools     |
| `deps`    | Dependencies        |

### Examples

```bash
# Feature
feat(client): add character customization screen

# Bug fix
fix(network): resolve packet loss during high latency

# Documentation
docs: update API reference for matchmaking

# Refactor with breaking change
refactor(server)!: redesign authentication flow

BREAKING CHANGE: Auth tokens now use JWT format
```

## 🔄 Pull Request Process

### Before Submitting

- [ ] Code follows project style guidelines
- [ ] All tests pass locally
- [ ] New code has appropriate test coverage
- [ ] Documentation is updated if needed
- [ ] Commit messages follow conventions
- [ ] Branch is up to date with `main`

### PR Title Format

Use the same format as commit messages:

```
feat(client): add voice chat mute functionality
```

### PR Description Template

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing

Describe testing performed

## Screenshots (if applicable)

Add screenshots for UI changes

## Checklist

- [ ] Code follows style guidelines
- [ ] Self-reviewed code
- [ ] Added necessary documentation
- [ ] Tests added/updated
- [ ] All tests passing
```

### Review Process

1. At least 1 approval required
2. All CI checks must pass
3. No unresolved comments
4. Squash and merge preferred

## 📝 Coding Standards

### Unity C# (Client)

```csharp
// Use PascalCase for public members
public class PlayerController : MonoBehaviour
{
    // Private fields with underscore prefix
    private float _moveSpeed = 5f;

    // Serialize private fields when needed
    [SerializeField]
    private Transform _spawnPoint;

    // Properties use PascalCase
    public bool IsMoving { get; private set; }

    // Methods use PascalCase
    public void MoveToPosition(Vector3 target)
    {
        // Local variables use camelCase
        var direction = (target - transform.position).normalized;
        // ...
    }

    // Unity callbacks
    private void Awake()
    {
        // Initialize components
    }

    private void Update()
    {
        // Per-frame logic
    }
}
```

#### Unity Best Practices

- Use `[SerializeField]` instead of public fields
- Cache component references in `Awake()`
- Avoid `Find()` methods in `Update()`
- Use object pooling for frequently spawned objects
- Keep `Update()` methods lean
- Use `async/await` with UniTask for async operations

### Backend C# (.NET)

```csharp
// Use file-scoped namespaces
namespace Tycoonverse.Server.Services;

// Interface prefix with 'I'
public interface IMatchService
{
    Task<Match> CreateMatchAsync(CreateMatchRequest request);
    Task<Match?> GetMatchAsync(Guid matchId);
}

// Implementation
public class MatchService : IMatchService
{
    // Readonly dependencies
    private readonly ILogger<MatchService> _logger;
    private readonly IMatchRepository _repository;

    // Constructor injection
    public MatchService(
        ILogger<MatchService> logger,
        IMatchRepository repository)
    {
        _logger = logger;
        _repository = repository;
    }

    // Async methods end with 'Async'
    public async Task<Match> CreateMatchAsync(CreateMatchRequest request)
    {
        _logger.LogInformation("Creating match for {PlayerCount} players",
            request.PlayerCount);

        var match = new Match
        {
            Id = Guid.NewGuid(),
            CreatedAt = DateTime.UtcNow
        };

        await _repository.AddAsync(match);
        return match;
    }
}
```

#### .NET Best Practices

- Use nullable reference types
- Prefer records for DTOs
- Use dependency injection
- Follow async/await patterns
- Use structured logging
- Validate inputs with FluentValidation or DataAnnotations

### General Guidelines

- **Line length**: Max 120 characters
- **Indentation**: 4 spaces (no tabs)
- **Braces**: Opening brace on same line (C#)
- **Comments**: Prefer self-documenting code; add comments for "why" not "what"
- **TODO**: Use `// TODO:` with description and ticket number if applicable

## 🧪 Testing Guidelines

### Client (Unity)

- Use Unity Test Framework
- Write playmode tests for gameplay logic
- Write editmode tests for utility classes
- Mock network calls for offline testing

### Server (.NET)

- Use xUnit for unit tests
- Use FluentAssertions for assertions
- Use Moq for mocking
- Aim for 80%+ code coverage on business logic

```csharp
public class MatchServiceTests
{
    [Fact]
    public async Task CreateMatch_WithValidRequest_ReturnsMatch()
    {
        // Arrange
        var mockRepo = new Mock<IMatchRepository>();
        var service = new MatchService(
            Mock.Of<ILogger<MatchService>>(),
            mockRepo.Object);

        var request = new CreateMatchRequest { PlayerCount = 4 };

        // Act
        var result = await service.CreateMatchAsync(request);

        // Assert
        result.Should().NotBeNull();
        result.Id.Should().NotBeEmpty();
        mockRepo.Verify(r => r.AddAsync(It.IsAny<Match>()), Times.Once);
    }
}
```

## ❓ Questions?

- Open a [Discussion](https://github.com/your-org/tycoonverse/discussions)
- Ask in [Discord](https://discord.gg/tycoonverse)
- Contact maintainers

Thank you for contributing! 🎮

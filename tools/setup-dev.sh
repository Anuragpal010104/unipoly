#!/bin/bash
# =============================================================================
# Development Environment Setup Script
# =============================================================================
# This script checks if all required development tools are installed.
# Run this before starting development to ensure your environment is ready.
#
# Usage:
#   chmod +x tools/setup-dev.sh
#   ./tools/setup-dev.sh
#
# Or on Windows (Git Bash):
#   bash tools/setup-dev.sh
#
# Exit codes:
#   0 - All tools are installed
#   1 - One or more tools are missing
# =============================================================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Track missing tools
MISSING_TOOLS=()

# =============================================================================
# Helper Functions
# =============================================================================

print_header() {
    echo ""
    echo -e "${BLUE}=============================================${NC}"
    echo -e "${BLUE}  Tycoonverse Development Environment Setup${NC}"
    echo -e "${BLUE}=============================================${NC}"
    echo ""
}

print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}!${NC} $1"
}

print_info() {
    echo -e "${BLUE}ℹ${NC} $1"
}

check_command() {
    local cmd=$1
    local name=$2
    local install_hint=$3
    local min_version=$4

    if command -v "$cmd" &> /dev/null; then
        local version
        case "$cmd" in
            git)
                version=$(git --version | cut -d' ' -f3)
                ;;
            dotnet)
                version=$(dotnet --version)
                ;;
            node)
                version=$(node --version | tr -d 'v')
                ;;
            docker)
                version=$(docker --version | cut -d' ' -f3 | tr -d ',')
                ;;
            npm)
                version=$(npm --version)
                ;;
            *)
                version="installed"
                ;;
        esac
        print_success "$name: $version"
        return 0
    else
        print_error "$name: NOT FOUND"
        print_info "  Install: $install_hint"
        MISSING_TOOLS+=("$name")
        return 1
    fi
}

check_optional_command() {
    local cmd=$1
    local name=$2
    local install_hint=$3

    if command -v "$cmd" &> /dev/null; then
        print_success "$name: $(command -v "$cmd")"
    else
        print_warning "$name: Not found (optional)"
        print_info "  Install: $install_hint"
    fi
}

# =============================================================================
# Main Script
# =============================================================================

print_header

echo "Checking required tools..."
echo ""

# -----------------------------------------------------------------------------
# Required Tools
# -----------------------------------------------------------------------------

echo -e "${BLUE}Required Tools:${NC}"
echo "---------------"

# Git
check_command "git" "Git" \
    "https://git-scm.com/downloads" \
    "2.40"

# .NET SDK
check_command "dotnet" ".NET SDK" \
    "https://dotnet.microsoft.com/download" \
    "8.0"

# Node.js
check_command "node" "Node.js" \
    "https://nodejs.org/ (LTS recommended)" \
    "18.0"

# npm (comes with Node.js)
check_command "npm" "npm" \
    "Included with Node.js" \
    "9.0"

# Docker
check_command "docker" "Docker" \
    "https://www.docker.com/products/docker-desktop" \
    "24.0"

echo ""

# -----------------------------------------------------------------------------
# Optional Tools
# -----------------------------------------------------------------------------

echo -e "${BLUE}Optional Tools:${NC}"
echo "---------------"

# Unity Hub (check common installation paths)
if [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "win32" ]]; then
    # Windows
    if [[ -f "/c/Program Files/Unity Hub/Unity Hub.exe" ]] || [[ -f "$LOCALAPPDATA/Programs/Unity Hub/Unity Hub.exe" ]]; then
        print_success "Unity Hub: Installed"
    else
        print_warning "Unity Hub: Not found in default locations"
        print_info "  Install: https://unity.com/download"
    fi
elif [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    if [[ -d "/Applications/Unity Hub.app" ]]; then
        print_success "Unity Hub: Installed"
    else
        print_warning "Unity Hub: Not found"
        print_info "  Install: https://unity.com/download"
    fi
else
    # Linux
    check_optional_command "unityhub" "Unity Hub" \
        "https://unity.com/download"
fi

# Blender (optional for asset pipeline)
check_optional_command "blender" "Blender" \
    "https://www.blender.org/download/"

# Terraform (for infrastructure)
check_optional_command "terraform" "Terraform" \
    "https://developer.hashicorp.com/terraform/downloads"

# kubectl (for Kubernetes)
check_optional_command "kubectl" "kubectl" \
    "https://kubernetes.io/docs/tasks/tools/"

echo ""

# -----------------------------------------------------------------------------
# Docker Status Check
# -----------------------------------------------------------------------------

echo -e "${BLUE}Docker Status:${NC}"
echo "--------------"

if command -v docker &> /dev/null; then
    if docker info &> /dev/null; then
        print_success "Docker daemon: Running"

        # Check Docker Compose
        if docker compose version &> /dev/null; then
            print_success "Docker Compose: $(docker compose version --short)"
        elif docker-compose --version &> /dev/null; then
            print_success "Docker Compose (standalone): $(docker-compose --version | cut -d' ' -f4)"
        else
            print_warning "Docker Compose: Not found"
            print_info "  Docker Compose V2 is included with Docker Desktop"
        fi
    else
        print_error "Docker daemon: Not running"
        print_info "  Start Docker Desktop or the Docker service"
    fi
else
    print_error "Docker: Not installed"
fi

echo ""

# -----------------------------------------------------------------------------
# Environment Variables Check
# -----------------------------------------------------------------------------

echo -e "${BLUE}Environment Variables:${NC}"
echo "----------------------"

if [[ -n "$UNITY_LICENSE_FILE" ]]; then
    print_success "UNITY_LICENSE_FILE: Set"
else
    print_warning "UNITY_LICENSE_FILE: Not set (needed for CI builds)"
fi

if [[ -n "$DOTNET_ROOT" ]]; then
    print_success "DOTNET_ROOT: $DOTNET_ROOT"
else
    print_info "DOTNET_ROOT: Using default"
fi

echo ""

# -----------------------------------------------------------------------------
# Project Structure Check
# -----------------------------------------------------------------------------

echo -e "${BLUE}Project Structure:${NC}"
echo "------------------"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

check_dir() {
    local dir=$1
    if [[ -d "$PROJECT_ROOT/$dir" ]]; then
        print_success "$dir/"
    else
        print_warning "$dir/ - Not found (will be created)"
        mkdir -p "$PROJECT_ROOT/$dir"
        print_info "  Created: $dir/"
    fi
}

check_dir "client/unity"
check_dir "server"
check_dir "infra"
check_dir "tools"
check_dir "docs"

echo ""

# -----------------------------------------------------------------------------
# Summary
# -----------------------------------------------------------------------------

echo -e "${BLUE}=============================================${NC}"

if [[ ${#MISSING_TOOLS[@]} -eq 0 ]]; then
    echo -e "${GREEN}✓ All required tools are installed!${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. Open Unity Hub and add the client/unity project"
    echo "  2. Run 'cd server && dotnet restore' to restore packages"
    echo "  3. Run 'docker-compose up -d' to start local services"
    echo ""
    exit 0
else
    echo -e "${RED}✗ Missing ${#MISSING_TOOLS[@]} required tool(s):${NC}"
    for tool in "${MISSING_TOOLS[@]}"; do
        echo "  - $tool"
    done
    echo ""
    echo "Please install the missing tools and run this script again."
    echo ""
    exit 1
fi

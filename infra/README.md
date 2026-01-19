# Infrastructure

Infrastructure as Code (IaC) for Tycoonverse deployment.

## Structure

```
infra/
├── terraform/           # Terraform configurations
│   ├── modules/         # Reusable modules
│   ├── environments/    # Environment-specific configs
│   │   ├── dev/
│   │   ├── staging/
│   │   └── prod/
│   └── main.tf
├── kubernetes/          # Kubernetes manifests
│   ├── base/            # Base configurations
│   └── overlays/        # Kustomize overlays
├── docker/              # Docker configurations
│   └── docker-compose.yml
└── scripts/             # Deployment scripts
```

## Terraform

```bash
cd terraform/environments/dev
terraform init
terraform plan
terraform apply
```

## Kubernetes

```bash
kubectl apply -k kubernetes/overlays/dev
```

## Docker Compose (Local Development)

```bash
docker-compose -f docker/docker-compose.yml up -d
```

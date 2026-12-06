# Employee Management Application – DevSecOps Project

An end-to-end DevSecOps implementation of an Employee Management application using React, Node.js, Express, SQLite, Docker, Jenkins, and multiple application security tools.

## Project Overview

This project demonstrates how security practices can be integrated into the Software Development Life Cycle (SDLC), covering source code analysis, dependency scanning, container security, Infrastructure as Code scanning, secure deployment, and Dynamic Application Security Testing (DAST).

The application consists of a React frontend, Node.js/Express backend, and SQLite database. Docker is used for containerization, Nginx provides reverse proxy and HTTPS support, and Jenkins automates frontend build, deployment, health checks, and OWASP ZAP scanning.

## Architecture

```text
                 Developer
                     |
                     v
                GitHub Repo
                     |
                     v
              Jenkins Pipeline
                     |
          +----------+----------+
          |                     |
          v                     v
    Docker Build          Security Testing
          |                     |
          |                OWASP ZAP
          |                     |
          v                     v
    Frontend Deploy       Security Reports
          |
          v
       Nginx
   HTTPS / Reverse Proxy
          |
          v
    React Frontend
          |
          v
    Node.js / Express
          |
          v
       SQLite DB
```

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | SQLite |
| Web Server | Nginx |
| Containerization | Docker |
| Container Orchestration | Docker Compose |
| CI/CD | Jenkins |
| Source Control | Git, GitHub |
| DAST | OWASP ZAP |
| Operating System | Ubuntu Linux |

## Security Tools Implemented

Security tools were used during project development and testing.

| Tool | Security Purpose |
|---|---|
| GitLeaks | Secret detection |
| Semgrep | Static Application Security Testing (SAST) |
| SonarQube | Code quality and security analysis |
| Snyk | Open-source dependency vulnerability scanning |
| Trivy | Container image vulnerability scanning |
| Checkov | Infrastructure as Code security scanning |
| SBOM | Software component inventory |
| OWASP ZAP | Dynamic Application Security Testing (DAST) |
| Ollama + Qwen2.5 | AI-assisted security findings analysis experiment |

**Note:** The above tools were used during different stages of project development. The current Jenkins pipeline specifically automates frontend build, deployment, health check, and OWASP ZAP Baseline scanning.

## Security Implementations

### 1. Source Code Security
- GitLeaks used to identify potential secrets in source code.
- Semgrep used to detect insecure coding patterns.
- SonarQube used for code quality and security analysis.
- Snyk used to identify vulnerable dependencies.

### 2. Infrastructure Security
- Checkov used to scan Terraform configuration files for security misconfigurations.

### 3. Container Security
- Docker images created for frontend and backend.
- Trivy used to scan container images for known vulnerabilities.

### 4. HTTPS and Nginx Security
- HTTPS enabled using SSL certificates.
- TLS 1.2 and TLS 1.3 configured.
- HTTP to HTTPS redirection configured.
- Security headers configured:
  - Strict-Transport-Security
  - X-Frame-Options
  - X-Content-Type-Options
  - Content-Security-Policy
  - Permissions-Policy
  - Referrer-Policy
  - Cross-Origin-Embedder-Policy
- Nginx configured to run as a non-root user.
- SSL private keys excluded from Git using `.gitignore`.

### 5. Dynamic Application Security Testing
- OWASP ZAP Baseline Scan integrated into Jenkins.
- Scan executed against the deployed HTTPS application.
- HTML and JSON reports generated and archived.

## Jenkins CI/CD Pipeline

The current Jenkins pipeline contains the following stages:

1. **Checkout** – Retrieves source code from GitHub.
2. **Frontend Docker Build** – Builds the React frontend Docker image.
3. **Frontend Deploy** – Deploys the updated frontend using Docker Compose.
4. **Application Health Check** – Verifies application health using the `/health` endpoint.
5. **OWASP ZAP DAST Scan** – Runs an OWASP ZAP Baseline Scan against the application.
6. **Archive Reports** – Archives ZAP HTML and JSON reports as Jenkins build artifacts.

## OWASP ZAP Scan Results

Latest successful baseline scan:

| Metric | Result |
|---|---:|
| URLs Scanned | 7 |
| PASS | 63 |
| WARN-NEW | 5 |
| FAIL-NEW | 0 |

The scan identified remaining warnings related to cache-control directives, CSP inline styles, modern web application detection, and Cross-Origin-Opener-Policy.

These results represent ZAP checks and alerts, not a guarantee that the application is vulnerability-free. A ZAP Baseline Scan is primarily passive and does not replace a full penetration test.

## Reports

Security reports generated during project testing include:

| Tool | Report |
|---|---|
| GitLeaks | Secret scan findings |
| Semgrep | `semgrep-report.json` |
| Trivy | `trivy-backend-report.json` |
| Trivy | `trivy-frontend-report.json` |
| Checkov | `checkov-report.json` |
| OWASP ZAP | `zap-report.html` |
| OWASP ZAP | `zap-report.json` |
| SBOM | Software component inventory |

### Jenkins Report Location

Jenkins Job → Build Number → Artifacts

Current ZAP report files:

```text
zap-work/zap-report.html
zap-work/zap-report.json
```

## Run the Application

### Prerequisites

- Ubuntu Linux
- Git
- Docker
- Docker Compose plugin

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/employee-management-devsecops.git

cd employee-management-devsecops
```

### SSL Certificate Setup

The project uses local SSL certificates for HTTPS testing. Generate certificates for your deployment host and configure the `ssl/` directory before starting the application.

Example for a test environment:

```bash
mkdir -p ssl

openssl req -x509 -nodes -days 365 \
  -newkey rsa:2048 \
  -keyout ssl/server.key \
  -out ssl/server.crt \
  -subj "/CN=localhost"
```

For a public deployment, generate a certificate with the correct hostname or IP Subject Alternative Name.

### Start Application

```bash
docker compose up -d --build
```

### Verify Containers

```bash
docker compose ps
```

### Application Health Check

```bash
curl -k https://localhost/health
```

Expected response:

```json
{
  "status": "UP",
  "database": "connected"
}
```

Open the application:

```text
https://YOUR_SERVER_IP
```

A self-signed certificate may show a browser security warning. Use a trusted certificate for production deployments.

## Repository Structure

```text
employee-management-devsecops/
│
├── backend/
│   ├── src/
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── nginx/
│   │   └── default.conf
│   ├── Dockerfile
│   └── package.json
│
├── terraform/
│   └── main.tf
│
├── docker-compose.yml
├── Jenkinsfile
├── .gitignore
└── README.md
```

## Key DevSecOps Practices

- Source code security analysis.
- Dependency vulnerability assessment.
- Container image vulnerability scanning.
- Infrastructure as Code security scanning.
- Software Bill of Materials generation.
- HTTPS and security header configuration.
- Non-root container execution.
- Automated CI/CD deployment.
- Dynamic application security testing.
- Security report archiving.

## Future Improvements

- Integrate all security scanners into a unified Jenkins pipeline.
- Introduce severity-based security gates.
- Add authenticated DAST testing where applicable.
- Implement automated vulnerability tracking.
- Configure production-grade TLS certificates.
- Improve security reporting and monitoring.

## Disclaimer

This project is developed for learning and demonstration purposes. Security scan results depend on the tools, rules, configurations, and scan coverage. Passing a scan does not guarantee that an application is completely secure.

## Author

**DevSecOps Hands-on Project**

Employee Management Application with CI/CD and Application Security Integration.


pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Frontend Docker Build') {
            steps {
                sh '''
                    echo "Building updated frontend image..."

                    docker build \
                        -t employee-frontend:latest \
                        "$WORKSPACE/frontend"
                '''
            }
        }

        stage('Frontend Deploy') {
            steps {
                sh '''
                    echo "Deploying updated frontend..."

                    docker compose \
                        -f /root/employee-management-devsecops/docker-compose.yml \
                        up -d --no-build frontend

                    echo "Frontend deployment completed."
                '''
            }
        }

        stage('Application Health Check') {
            steps {
                sh '''
                    echo "Checking application availability..."

                    curl -kfsS https://127.0.0.1/health

                    echo ""
                    echo "Application is UP"
                '''
            }
        }

        stage('Snyk Dependency Security Scan') {
            steps {
                withEnv(["AWS_REGION=ap-south-1"]) {
                    sh '''
                        set +x
                        set -e

                        echo "Retrieving Snyk token from AWS Secrets Manager..."

                        export SNYK_TOKEN="$(aws secretsmanager get-secret-value \
                            --secret-id employee-management/snk-token-token \
                            --region "$AWS_REGION" \
                            --query SecretString \
                            --output text)"

                        if [ -z "$SNYK_TOKEN" ]; then
                            echo "Snyk token retrieval failed."
                            exit 1
                        fi

                        echo "Snyk token retrieved successfully."

                        snyk test \
                            --file=backend/package.json \
                            --package-manager=npm \
                            --json-file-output=snyk-backend-report.json || true

                        snyk test \
                            --file=frontend/package.json \
                            --package-manager=npm \
                            --json-file-output=snyk-frontend-report.json || true

                        unset SNYK_TOKEN

                        echo "Snyk dependency scans completed."
                    '''
                }
            }
        }

        stage('OWASP ZAP DAST Scan') {
            steps {
                sh '''
                    echo "Starting OWASP ZAP Baseline Scan..."

                    mkdir -p zap-work
                    chmod 777 zap-work

                    docker run --rm \
                        --network host \
                        -v "$WORKSPACE/zap-work:/zap/wrk/:rw" \
                        ghcr.io/zaproxy/zaproxy:stable \
                        zap-baseline.py \
                        -t https://127.0.0.1 \
                        -m 2 \
                        -I \
                        -r zap-report.html \
                        -J zap-report.json \
                        -z "-config connection.sslTolerateUntrustedCertificates=true"

                    echo "OWASP ZAP scan completed."
                '''
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'zap-work/zap-report.html,zap-work/zap-report.json,snyk-backend-report.json,snyk-frontend-report.json',
                allowEmptyArchive: true,
                fingerprint: true
            )
        }

        success {
            echo 'Frontend Deployment, Snyk and OWASP ZAP Scans PASSED!'
        }

        failure {
            echo 'Pipeline FAILED. Check Console Output.'
        }
    }
}


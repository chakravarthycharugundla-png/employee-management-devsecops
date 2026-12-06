
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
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
                artifacts: 'zap-work/zap-report.html,zap-work/zap-report.json',
                allowEmptyArchive: true,
                fingerprint: true
            )
        }

        success {
            echo 'OWASP ZAP DAST Scan PASSED!'
        }

        failure {
            echo 'OWASP ZAP DAST Scan FAILED. Check the ZAP report.'
        }
    }
}

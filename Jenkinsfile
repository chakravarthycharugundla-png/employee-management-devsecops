pipeline {
    agent any

    tools {
        jdk 'jdk21'
        nodejs 'node24'
    }

    environment {
        SONAR_PROJECT_KEY = 'employee-management'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/chakravarthycharugundla-png/employee-management-devsecops.git'
            }
        }

        stage('GitLeaks Secret Scan') {
            steps {
                sh 'gitleaks detect --source . --no-git --verbose'
            }
        }

        stage('Verify Tools') {
            steps {
                sh 'java -version'
                sh 'git --version'
                sh 'node -v'
                sh 'npm -v'
            }
        }

        stage('Backend Dependencies') {
            steps {
                dir('backend') {
                    sh 'npm install'
                }
            }
        }

        stage('Frontend Dependencies') {
            steps {
                dir('frontend') {
                    sh 'npm install'
                }
            }
        }

        stage('SonarQube Analysis') {
            steps {
                script {
                    def scannerHome = tool 'SonarScanner'
                    withSonarQubeEnv('SonarQube') {
                        sh """
                            \${scannerHome}/bin/sonar-scanner \
                            -Dsonar.projectKey=employee-management \
                            -Dsonar.projectName=employee-management \
                            -Dsonar.sources=backend/src,frontend/src \
                            -Dsonar.exclusions=**/node_modules/**,**/dist/**
                        """
                    }
                }
            }
        }
    }
}


pipeline {
    agent any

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
    }
}


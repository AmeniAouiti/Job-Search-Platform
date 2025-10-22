pipeline {
    agent any

    environment {
        DOCKER_REGISTRY = 'your-docker-registry'
        BACKEND_IMAGE = "${DOCKER_REGISTRY}/job-search-backend:${BUILD_NUMBER}"
        FRONTEND_IMAGE = "${DOCKER_REGISTRY}/job-search-frontend:${BUILD_NUMBER}"
        ADMIN_IMAGE = "${DOCKER_REGISTRY}/job-search-admin:${BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Backend') {
            steps {
                dir('backend') {
                    sh 'mvn clean package -DskipTests'
                }
            }
        }

        stage('Build Frontend') {
            steps {
                dir('Frontend') {
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
        }

        stage('Build Admin') {
            steps {
                dir('Admin') {
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
        }

        stage('Dockerize Backend') {
            steps {
                dir('backend') {
                    sh "docker build -t ${BACKEND_IMAGE} ."
                }
            }
        }

        stage('Dockerize Frontend') {
            steps {
                dir('Frontend') {
                    sh "docker build -t ${FRONTEND_IMAGE} ."
                }
            }
        }

        stage('Dockerize Admin') {
            steps {
                dir('Admin') {
                    sh "docker build -t ${ADMIN_IMAGE} ."
                }
            }
        }

        stage('Push Docker Images') {
            steps {
                sh "docker push ${BACKEND_IMAGE}"
                sh "docker push ${FRONTEND_IMAGE}"
                sh "docker push ${ADMIN_IMAGE}"
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh "kubectl apply -f k8s/backend-deployment.yaml"
                sh "kubectl apply -f k8s/frontend-deployment.yaml"
                sh "kubectl apply -f k8s/admin-deployment.yaml"
                sh "kubectl apply -f k8s/backend-service.yaml"
                sh "kubectl apply -f k8s/frontend-service.yaml"
                sh "kubectl apply -f k8s/admin-service.yaml"
            }
        }
    }
} 
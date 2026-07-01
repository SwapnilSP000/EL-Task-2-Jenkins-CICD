pipeline {
    agent any

    environment {
        APP_NAME = 'nodejs-ci-cd'
        DOCKERHUB_USER = 'swapnilsp00'
        IMAGE_NAME = 'nodejs-ci-cd'
        VERSION = "${BUILD_NUMBER}"
        FULL_IMAGE = "${DOCKERHUB_USER}/${IMAGE_NAME}:${VERSION}"
        LATEST_IMAGE = "${DOCKERHUB_USER}/${IMAGE_NAME}:latest"
        CONTAINER_NAME = 'nodejs-app'
    }

    stages {
        stage('Checkout Code') {
            steps {
                echo 'Checking out source code...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies...'
                sh 'npm install'
            }
        }

        stage('Parallel Quality Checks') {
            parallel {
                stage('Test Stage') {
                    steps {
                        echo 'Running tests...'
                        sh 'npm test'
                    }
                }
                stage('Lint Stage') {
                    steps {
                        echo 'Running lint...'
                        sh 'npm run lint'
                    }
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Docker image with tags:'
                sh """
                docker build -t $FULL_IMAGE -t $LATEST_IMAGE .
                """
            }
        }

        stage('Login to DockerHub') {
            steps {
                echo 'Logging into DockerHub...'
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'USER', passwordVariable: 'PASS')]) {
                    sh """
                    echo $PASS | docker login -u $USER --password-stdin
                    """
                }
            }
        }

        stage('Push Docker Image') {
            steps {
                echo 'Pushing images to DockerHub...'
                sh """
                docker push $FULL_IMAGE
                docker push $LATEST_IMAGE
                """
            }
        }

        stage('Deploy Container') {
            steps {
                echo 'Deploying container...'
                sh """
                docker stop $CONTAINER_NAME || true
                docker rm $CONTAINER_NAME || true
                docker run -d -p 3000:3000 --name $CONTAINER_NAME $LATEST_IMAGE
                """
            }
        }

        stage('Cleanup') {
            steps {
                echo 'Cleaning unused Docker images...'
                sh 'docker image prune -f'
            }
        }
    }

    post {
        success {
            echo 'PIPELINE SUCCESS - DEPLOYMENT DONE'
        }
        failure {
            echo 'PIPELINE FAILED - CHECK LOGS'
        }
    }
}


pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        timeout(time: 20, unit: 'MINUTES')
    }

    environment {
        APP_CONTAINER = 'explorewithus-app'
        APP_URL = 'http://localhost/api/health'
    }

    stages {

        stage('Git Checkout') {
            steps {
                echo 'Pulling latest code from GitHub...'
                checkout scm
            }
        }

        stage('Verify Docker Compose') {
            steps {
                sh '''
                    echo "Checking project files..."
                    test -f Dockerfile
                    test -f docker-compose.yml || test -f docker-compose.yaml

                    echo "Checking Docker..."
                    docker --version
                    docker-compose --version
                '''
            }
        }

        stage('Build and Deploy') {
            steps {
                sh '''
                    echo "Removing old application container..."
                    docker rm -f ${APP_CONTAINER} || true

                    echo "Building and deploying application..."
                    docker-compose up -d --build

                    echo "Current running containers:"
                    docker ps
                '''
            }
        }

        stage('Health Check') {
            steps {
                sh '''
                    echo "Waiting for application to become healthy..."

                    for i in $(seq 1 30); do
                        if curl -fsS ${APP_URL}; then
                            echo ""
                            echo "Application is healthy!"
                            exit 0
                        fi

                        echo "Attempt $i: Application not ready yet..."
                        sleep 5
                    done

                    echo "Application health check failed!"
                    docker logs --tail 100 ${APP_CONTAINER}
                    exit 1
                '''
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: ExploreWithUs deployed successfully!'
        }

        failure {
            echo 'FAILURE: ExploreWithUs deployment failed. Check the console output.'
        }

        always {
            echo 'Jenkins pipeline execution completed.'
        }
    }
}

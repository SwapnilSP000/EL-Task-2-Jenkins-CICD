# Advanced Jenkins CI/CD Pipeline

## Project Overview
This repository demonstrates a production-style CI/CD workflow using Jenkins, Docker, Node.js, and GitHub. It is designed for internship submissions and showcases how source code can be tested, containerized, and deployed automatically.

## Features
- GitHub SCM integration
- Jenkins pipeline automation
- Parallel execution for tests and linting
- Versioned Docker images
- DockerHub image push support
- Container deployment and cleanup
- Secure credential handling through Jenkins credentials

## Architecture
Code push → Jenkins triggers pipeline → install dependencies → run tests → run lint → build Docker image → push image → deploy container → cleanup old resources.

## Folder Structure
```text
.
├── .github/
│   └── docs/
│       └── screenshots/
├── scripts/
├── tests/
├── app.js
├── Dockerfile
├── Jenkinsfile
├── package.json
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── SECURITY.md
├── PROJECT_STRUCTURE.md
├── .env.example
├── .gitignore
└── .dockerignore
```

## Prerequisites
- Node.js 18+
- npm
- Docker Desktop or Docker Engine
- Jenkins with Docker and GitHub plugins

## Installation
```bash
npm install
npm test
npm run lint
```

## Docker Commands
```bash
docker build -t nodejs-ci-cd .
docker run -d -p 3000:3000 --name nodejs-app nodejs-ci-cd
docker ps
docker images
```

## Jenkins Setup
1. Install Jenkins.
2. Add the Docker and GitHub plugins.
3. Create a Jenkins pipeline job.
4. Connect the GitHub repository.
5. Add DockerHub credentials with ID `dockerhub-creds`.
6. Let Jenkins detect the included Jenkinsfile.

## Pipeline Explanation
The Jenkins pipeline contains stages for:
1. Checkout Source
2. Install Dependencies
3. Test
4. Lint
5. Build Docker Image
6. Login to DockerHub
7. Push Docker Image
8. Deploy Container
9. Cleanup

## Screenshots
Suggested screenshots to include in your submission:
- GitHub repository home
- Jenkins dashboard
- Pipeline stages
- Successful green build
- Docker images output
- Running container output
- Browser view of the application
- DockerHub repository page

## Future Improvements
- Add deployment to a cloud VM or Kubernetes cluster
- Introduce staging and production environments
- Add Slack or email notifications
- Add quality gates and code coverage reports

## Interview Questions
- What is Jenkins?
- What is CI/CD?
- What is a Jenkinsfile?
- What is the difference between declarative and scripted pipelines?
- Why is Docker used in CI/CD?
- How do Jenkins credentials improve security?
- Why is versioning Docker images useful?

## Conclusion
This project provides a practical example of how modern DevOps pipelines automate testing, building, packaging, and deployment workflows.

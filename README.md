# Student Grade Calculator

A beginner-friendly web application that calculates the total marks, average, and pass/fail result for three subjects.

## Technologies
- HTML
- CSS
- JavaScript
- Nginx Alpine
- Docker
- Kubernetes

## Run with Docker

Build the image:

```bash
docker build -t student-grade-calculator:1.0 .
```

Run the container:

```bash
docker run -d --name grade-calculator -p 8080:80 student-grade-calculator:1.0
```

Open http://localhost:8080

## Push to Docker Hub

Replace `YOUR_DOCKERHUB_USERNAME` with your Docker Hub username:

```bash
docker tag student-grade-calculator:1.0 YOUR_DOCKERHUB_USERNAME/student-grade-calculator:1.0
docker login
docker push YOUR_DOCKERHUB_USERNAME/student-grade-calculator:1.0
```

## Deploy to Kubernetes

Update the image name in `deployment.yaml`, then run:

```bash
kubectl apply -f deployment.yaml
kubectl get deployments
kubectl get pods
kubectl get services
```

The Deployment is configured to run 3 replicas.

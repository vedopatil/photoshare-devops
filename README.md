# PhotoShare - DevOps Implementation

As asked in the assignment, I have kept this a simple photo sharing app, named PhotoShare, whch complies with both the requirements of the application being simple, and is complex enough to run an automated test for new pushed version of application.

#### I'll be using Node.js for this project.

This app will be simple, no UI complications, just allowed to upload a photo, and uploaded photos will be viewd as community photos on the same application. 

### 1. Project overview.
The project, PhotoShare, has a primary goal of allowing the user to upload the photos, to view uploaded photos.

The initial deployment of the app will be simple webpage, as this project is primarily done to demonstrate DevOps capabilities.

The app will have a single webpage; a upload button, so we can demonstrate upload functionality. This is mainly done to include the use case of AWS S3 in this project; plus the upload functionality will need a configuration, making this more than a static website merely showing images.

### 2. Prerequisites.
Before running the application, make sure the following tools are installed on your system:
- Node.js (version 22 or compatible).
- npm (comes with Node.js).
- Git, to clone the repository.
- Docker, if you want to build and run the application inside a container.
- kubectl and Kind or Minikube, if you want to test the Kubernetes deployment locally.
### 3. How to run the application locally.
First, clone the repository and navigate to the project directory.

    git clone https://github.com/vedopatil/photoshare-devops.git
    cd photoshare-devops/app


Install the required dependencies:

    npm install


Start the application:

    npm start


The application will be available at 
http://localhost:3000. You can also access the health endpoint at http://localhost:3000/health to verify that the application is running properly.
### 4. How to run tests.
The application uses Node.js' built-in test runner to perform automated tests.

Navigate to the application directory:

    cd app

Run the tests:

    npm test


The tests check the homepage and health endpoint to ensure that the application responds correctly. These tests are also executed automatically through GitHub Actions whenever code is pushed or a pull request is created.

### 5. How to build and run with Docker.

Here I've simply given concrete instructions to implement this project in DOcker, including docker image building, running the container, port and environment configurations, etc.

Commands to build the Docker image:

    docker build -t photoshare:v1 .

here the build part tells docker to build, -t tags the image as v1, you can adjust is as needed, the example has the image name as 'photoshare'.

Command to run DOcker Container:
Now that the image is built, assuming the earlier comand was executed properly; it's time to run that image in a docker container, this will actually allow us to access the application.

    docker run -d -p 3000:3000 --name photoshare-container photoshare:v1

Here, -d will keep the process running in background, can be excluded, -p specifies port 3000 of docker container to map to port 3000 of your, aka user's local machine.

Application port is configured on port 3000, as mentioned earlier.


### 6. How to deploy using Kind/Minikube.
For this project, I've used Kind (Kubernetes in Docker) to create a local Kubernetes cluster and test the deployment without requiring an actual cloud environment.

The Kubernetes configuration files are available inside the k8s/ directory. They include the Deployment, Service and ConfigMap configurations, along with readiness and liveness probes.

After creating the cluster and loading the Docker image, apply the Kubernetes manifests:

    kubectl apply -f k8s/


Check whether the Pods are running:

    kubectl get pods


To access the application locally, use port forwarding:
kubectl port-forward service/photoshare-service 8080:3000

The application can then be accessed at http://localhost:8080.
### 7. How the GitHub Actions workflow works.
The GitHub Actions workflow is configured inside .github/workflows/ci.yml.

Simply put:
New code is pushed to the repository
                 |
                 V
GitHub Actions starts the workflow
                 |
                 V
Checks out the repository
                 |
                 V
Sets up Node.js and installs dependencies
                 |
                 V
Runs automated tests
                 |
                 V
Builds the Docker image
                 |
                 V
Workflow succeeds if all steps pass


This ensures that every new change is tested and that the Docker image can be built successfully before considering the changes ready.
### 8. Link or reference to the AWS deployment documentation.
The AWS deployment approach, including the selected runtime, Docker image movement, networking, security considerations, application exposure and monitoring, is explained separately in the following document:

https://github.com/vedopatil/photoshare-devops/blob/main/docs/aws-deployment.md
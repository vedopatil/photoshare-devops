# PhotoShare - DevOps Implementation

As asked in the assignment, I have kept this a simple photo sharing app, named PhotoShare, whch complies with both the requirements of the application being simple, and is complex enough to run an automated test for new pushed version of application.

#### I'll be using Node.js for this project.

This app will be simple, no UI complications, just allowed to upload a photo, and uploaded photos will be viewd as community photos on the same application. 

### 1. Project overview.
The project, PhotoShare, has a primary goal of allowing the user to upload the photos, to view uploaded photos.

The initial deployment of the app will be simple webpage, as this project is primarily done to demonstrate DevOps capabilities.

The app will have a single webpage; a upload button, so we can demonstrate upload functionality. This is mainly done to include the use case of AWS S3 in this project; plus the upload functionality will need a configuration, making this more than a static website merely showing images.

### 2. Prerequisites.

We'll look into what services need to be pre-installed for running this application;

### 3. How to run the application locally.
### 4. How to run tests.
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
### 7. How the GitHub Actions workflow works.

Simply put:

            new code is pushed to the repository
                                |
                                V
    as configured in workflow file, the code runs the Build and Test Job
                                |
                                V
    where GH Actions, checks the repo, sets up node.js, installs dependencies, runs tests and builds Docker image


### 8. Link or reference to the AWS deployment documentation.
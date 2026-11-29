## AWS Deployment

### 1. AWS architecture diagram.

This diagram aims to explain the AWS ARchitecture whcih will be required to deploy this application. I've tried to keep it as elaborate as possible, as this is the main part of the project. The diagram was made using draw.io, using official AWS diagram material.

![PhotoShare AWS Architecture](./PhotoShare_AWS_implementation.jpg)

### 2. Chosen AWS runtime and why you selected it.

I have chosen the AWS + DOcker runtime approach, with the primary of keeping the application simple, straight-forward, and easy to explain. EC2 provides us with the server compute capacity, while Docker helps manage images that GitHub Actions generate. ECS or EKS, would be over-engineeering for such a simple application, and the will also be difficult to architect and plan in the given time constraint,hence, I have decided on Ec2 + Docker.

### 3. How the Docker image moves from GitHub Actions to ECR.

As we can see in the diagram above, the Docker image built in GitHub actions, doesn't directly go into the ECR, or Elastic Container Registry, the Virtual Runner which GitHub spins up, in this case linux vm, is used as a runner to upload the file, additionally, it isn't possible for any random VM to just access anyting in Cloud, so they need privileges to be given, so the VM is given the required upload permissions, using IAM Role, which stays in line with security principles which we will see in further points; simply put, GitHub spins up a runner VM, VM assumes an IAM Role, uploads the Image to the ECR with the short lived permissions it got due to that role.
### 4. How the application is deployed from ECR to AWS.

This is the part where I can go on in details puttting everything in granular details in the working of the application, but neither do you, the reader have time for that long story, nor do I have time, so we will keep it short and simple.

The developer pushes the file from his local machine to the GitHub repository, the GitHub actoins is configured, using the ci.yml file to run tests and if the tests pass, build a docker image; as explained in earlier point, the image is stored to the ECR using Vm Runner. after the image is stored in ECR; the EC2,, using the IAM Role, with configured permissions, authenticates and pulls required Docker images; the Docker thus runs the application using that image; and the application runs on, current 2 instances, which may vary due to scaling, based upon the requirements. The ALB, Application Load Balancer, distributes the incoming traffic equally between both the instances; the application remains accessible via Route 53 hosted zones, which allows the users to type in domain name and get access to the application. Also route 53 connects to ALB, and the traffic flow is thus distributed from there. Moreover, the application, currently involving just photos storage, will use a comman S3 bucket, so irrespective of the Instance, the photos stay in the same secured source, also, the bucket will only be accesses by the instances after assuming a least privilege IAM Role, with read and upload access; every other action will be under implicit deny. All this would be monitored using cloudwatch, which will be coollecting logs from all the involved components.

### 5. Basic networking and security considerations.

For the basic networking and security setup, the whole infrastructure is placed inside a VPC, which provides an isolated AWS network for our resources. Inside this VPC, we divide the network into a public subnet and a private subnet; the public subnet contains the ALB and the NAT Gateway, whereas the private subnet holds the EC2 instances. To handle the outside connectivity, an Internet Gateway is attached to connect the VPC to the internet, while the NAT Gateway allows the EC2 instances in the private subnet to reach out and access external services, like pulling images from ECR, without exposing them to incoming public traffic. Security Groups are configured across these resources to strictly control which traffic is allowed in and out. This ensures that the users can only reach the application through the ALB, and never directly through the private EC2 instances.

### 6. How you would expose the application.
To expose the application to the users, we place an ALB, Application Load Balancer, inside the public subnet, which acts as the main public entry point for the incoming traffic. The target group of this ALB is then configured with both the EC2 instances, so the ALB knows where to send the traffic. Meanwhile, the EC2 instances themselves remain completely private and are not exposed directly to the outside internet. When the users want to access the application, they hit the ALB's DNS address, and from there, the ALB receives the requests and forwards them directly to the application running inside the Docker containers on those private instances.

### 7. Basic logging/monitoring approach*.

For monitoring the environment, CloudWatch is used to collect all the application logs as well as the EC2 system logs from the involved components. Along with logs, CloudWatch continuously monitors key infrastructure metrics like CPU usage across the instances, while ALB metrics help keep track of incoming user requests and any errors occurring at the load balancer level. Moreover, CloudWatch alarms are configured to automatically notify the administrators whenever certain thresholds are exceeded, ensuring that any spikes or failures are caught early. Overall, this setup helps us quickly identify application errors and troubleshoot infrastructure problems before they affect the users.
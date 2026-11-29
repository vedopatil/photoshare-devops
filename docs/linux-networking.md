
1. CPU, memory and disk checks

When the application runs slowly or crashes, we first check if the server has enough resources. High CPU indicates heavy processing, low memory can terminate processes, and a full disk prevents photo uploads and logging.

    top
    free -h
    df -h
    du -sh /path

2. Running processes

A process is a running instance of a program. If PhotoShare stops responding, we check if its Node.js process is still running or terminate a stuck one.

    ps aux
    ps aux | grep node
    pgrep -a node
    kill 

3. Listening ports

A listening port is where an application waits for incoming connections. Since PhotoShare uses port 3000 by default, we verify whether the application is actively listening on it using TCP (-t), UDP (-u), listening (-l), numerical (-n), and process (-p) flags.

    sudo ss -tulnp
    sudo ss -tulnp | grep :3000

4. Network interfaces and routes

A network interface connects the machine to a network, while routes determine where traffic goes. These commands help diagnose connectivity issues and check the machine's configuration.

    ip addr
    ip route

5. Application logs

Logs record application events and errors. When PhotoShare crashes or throws errors, we inspect the container or system service logs to find the root cause.

    docker logs <container_name>
    docker logs -f <container_name>
    journalctl -u <service_name>
    journalctl -u <service_name> -f

6. 127.0.0.1 vs 0.0.0.0

127.0.0.1 is localhost and only accepts connections from the same machine. 0.0.0.0 listens on all available network interfaces. Our application binds to 0.0.0.0:3000 so it can receive traffic forwarded to the container rather than blocking external requests.

7. Public IP vs private IP

A Public IP is used for communication over the public internet, whereas a Private IP is used inside isolated networks like an AWS VPC (such as 10.0.0.0/8, 172.16.0.0/12, or 192.168.0.0/16). In our setup, the ALB is publicly accessible, while the EC2 instances use private IP addresses inside the VPC.

8. Host port vs container port

Docker containers have isolated networks, so we map a host port to a container port. Below, traffic arriving at host port 8080 is forwarded to port 3000 where the application listens inside the container.

    docker run -p 8080:3000 photoshare

9. Basic TCP and HTTP concepts

TCP provides reliable, ordered communication and retransmits lost data. HTTP runs over TCP using methods like GET, POST, PUT, and DELETE, returning status codes like 200 (success), 404 (not found), or 500 (server error). When a user opens PhotoShare, the browser sends an HTTP request over TCP, and our Express app returns an HTTP response.

10. AWS Security Groups

A Security Group is a virtual firewall attached to AWS resources that controls inbound and outbound traffic. The ALB Security Group allows public traffic, while the EC2 Security Group only allows traffic coming from the ALB Security Group, preventing direct public access to the instances.

11. Testing network connectivity

We use curl to send HTTP requests and check responses, and nc (netcat) to verify basic connectivity to a specific host and port.

    curl http://localhost:3000/health
    nc -zv  

12. DNS resolution

DNS translates domain names into IP addresses. When users enter the domain name, DNS resolves it to the ALB's DNS name and underlying IP address so traffic reaches the application.
# Server Application

The server application is capable of spawning multiple processes running the SQLancer JAR file. 

## Server Details

- **Port**: The server runs on port `8081`. If both parent and child processes run on the same machine, remember to change the port number of SQLancer.
- **JAR Location**: The server can take an argument specifying the JAR location. By default, it is set to `../target/sqlancer-2.0.0.jar`.

## Building and Running the Server

1. **Build the Server**:
   ```sh
   mvn clean package
   ```
2. **Run the Server:**:
    ```sh
    java -jar target/server-*.jar
    ```
    Or, equivalently:
    ```sh
    java -jar target/server-*.jar "../target/sqlancer-2.0.0.jar"    
    ```

## Termination
When the server is terminated, it will also kill the child processes.
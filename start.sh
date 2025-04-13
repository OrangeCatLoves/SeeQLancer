mvn clean package -DskipTests;

cd server;

mvn clean package -DskipTests;
java -jar target/server-*.jar;
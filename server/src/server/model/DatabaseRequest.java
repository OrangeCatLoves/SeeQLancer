package server.model;

public class DatabaseRequest {
    public Long databaseId;
    public String title;
    public String hostname;
    public String port;
    public String dbms;

    public DatabaseRequest() {
    }

    public DatabaseRequest(Long databaseId, String title, String hostname, String port, String dbms) {
        this.databaseId = databaseId;
        this.title = title;
        this.hostname = hostname;
        this.port = port;
        this.dbms = dbms;
    }

    public String getDbmsName() {
        return dbms;
    }

    public String getTitle() {
        return title;
    }

    public String getHostname() {
        return hostname;
    }

    public String getPort() {
        return port;
    }

}
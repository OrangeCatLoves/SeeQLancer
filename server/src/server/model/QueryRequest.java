package server.model;

public class QueryRequest {
    private String queries;

    public QueryRequest() {
    }

    public QueryRequest(String queries) {
        this.queries = queries;
    }

    public String getQueries() {
        return queries;
    }

    public void setQueries(String queries) {
        this.queries = queries;
    }
}
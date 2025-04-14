package server.services;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Properties;
import server.model.Database;

public class QueryExecutor {

    private final Database database;

    public QueryExecutor(Database database) {
        this.database = database;
    }

    public List<String> executeQueries(String queryString) {
        List<String> outputs = new ArrayList<>();
        String jdbcUrl;

        try {
            jdbcUrl = database.buildJdbcUrl();
        } catch (Exception e) {
            outputs.add("[ERROR] Failed to build JDBC URL: " + e.getMessage());
            return outputs;
        }

        Properties props = new Properties();
        if (database.getUsername() != null)
            props.setProperty("user", database.getUsername());
        if (database.getPassword() != null)
            props.setProperty("password", database.getPassword());

        try (Connection conn = props.isEmpty()
                ? DriverManager.getConnection(jdbcUrl)
                : DriverManager.getConnection(jdbcUrl, props);
                Statement stmt = conn.createStatement()) {

            String[] queries = queryString.split(";");
            for (String rawQuery : queries) {
                String query = rawQuery.trim();
                if (query.isEmpty())
                    continue;

                boolean isResultSet = stmt.execute(query);
                if (isResultSet) {
                    try (ResultSet rs = stmt.getResultSet()) {
                        ResultSetMetaData meta = rs.getMetaData();
                        int columnCount = meta.getColumnCount();
                        StringBuilder result = new StringBuilder();

                        // Header
                        for (int i = 1; i <= columnCount; i++) {
                            result.append(meta.getColumnName(i));
                            if (i < columnCount)
                                result.append("\t");
                        }
                        result.append("\n");

                        // Rows
                        while (rs.next()) {
                            for (int i = 1; i <= columnCount; i++) {
                                result.append(rs.getString(i));
                                if (i < columnCount)
                                    result.append("\t");
                            }
                            result.append("\n");
                        }

                        outputs.add(result.toString().trim());
                    }
                }
            }

        } catch (SQLException e) {
            outputs.add("[ERROR] " + e.getMessage());
        }
        return outputs;
    }
}

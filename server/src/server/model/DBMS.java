package server.model;

/**
 * Enumeration representing supported types of database management systems (DBMS).
 */
public enum DBMS {

    citus("citus"),
    clickhouse("clickhouse"),
    CnosDB("CnosDB"),
    cockroachdb("cockroachdb"),
    databend("databend"),
    datafusion("datafusion"),
    doris("doris"),
    duckdb("duckdb"),
    h2("h2"),
    hsqldb("hsqldb"),
    mariadb("mariadb"),
    materialize("materialize"),
    mysql("mysql"),
    oceanbase("oceanbase"),
    postgres("postgres"),
    presto("presto"),
    questdb("questdb"),
    sqlite3("sqlite3"),
    tidb("tidb"),
    ycql("ycql"),
    ysql("ysql"),
    virtual_db("virtual_db");

    private final String value;

    /**
     * Constructs a DBMS enum value with the specified string representation.
     *
     * @param value String value representing the DBMS.
     */
    DBMS(String value) {
        this.value = value;
    }

    /**
     * Returns the string representation of the DBMS.
     *
     * @return String representation of the DBMS.
     */
    @Override
    public String toString() {
        return this.value;
    }

    /**
     * Returns the DBMS enum corresponding to the specified string.
     *
     * @param value String representation of the DBMS.
     * @return DBMS enum value.
     * @throws IllegalArgumentException If the input string does not match any DBMS.
     */
    public static DBMS fromString(String value) {
        for (DBMS dbms : DBMS.values()) {
            if (dbms.value.equalsIgnoreCase(value)) {
                return dbms;
            }
        }
        throw new IllegalArgumentException("Invalid DBMS value: " + value);
    }
}

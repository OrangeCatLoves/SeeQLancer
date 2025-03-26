package server.model;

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

    DBMS(String value) {
        this.value = value;
    }

    @Override
    public String toString() {
        return this.value;
    }

    public static DBMS fromString(String value) {
        for (DBMS dbms : DBMS.values()) {
            if (dbms.value.equalsIgnoreCase(value)) {
                return dbms;
            }
        }
        throw new IllegalArgumentException("Invalid DBMS value: " + value);
    }
}

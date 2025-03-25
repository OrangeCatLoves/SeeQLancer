export const BASE_URL = "http://localhost:8081/api";

export const API_URLS = {
  bugs: {
    get: `${BASE_URL}/bugs/getBugs`,
    edit: `${BASE_URL}/bugs/editBug`,
    delete: `${BASE_URL}/bugs/deleteBug`,
  },
  labels: {
    get: `${BASE_URL}/labels/getLabels`,
    create: `${BASE_URL}/labels/createLabel`,
    delete: `${BASE_URL}/labels/deleteLabel`,
  },
  tests: {
    get: `${BASE_URL}/tests/getTests`,
    create: `${BASE_URL}/tests/createAndStartTest`,
    start: `${BASE_URL}/tests/startTest`,
    delete: `${BASE_URL}/tests/deleteTest`,
    stop: `${BASE_URL}/tests/stopTest`,
  },
  db: {
    get: `${BASE_URL}/db/getDBConfigs`,
    create: `${BASE_URL}/db/createDBConfig`,
    delete: `${BASE_URL}/db/deleteDBConfig`,
    edit: `${BASE_URL}/db/editDBConfig`,
  },
};

export const DMBS_ORACLE_MAP = {
  citus: ["QUERY_PARTITIONING", "NOREC", "PQS", "WHERE", "HAVING"],
  clickhouse: ["TLPWhere", "TLPDistinct", "TLPGroupBy", "TLPAggregate", "TLPHaving", "NoREC"],
  cnosdb: ["QUERY_PARTITIONING", "NOREC", "HAVING"],
  cockroachdb: ["NOREC", "AGGREGATE", "GROUP_BY", "HAVING", "WHERE", "DISTINCT", 
    "EXTENDED_WHERE", "QUERY_PARTITIONING", "CERT"],
  databend: ["QUERY_PARTITIONING", "NOREC", "HAVING", "WHERE", "GROUP_BY", "AGGREGATE", "DISTINCT", "PQS"],
  datafusion: ["NOREC", "QUERY_PARTITIONING_WHERE"],
  doris: ["NOREC", "HAVING", "WHERE", "GROUP_BY", "AGGREGATE", "DISTINCT", "QUERY_PARTITIONING", "PQS", "ALL"],
  duckDB: ["QUERY_PARTITIONING", "NOREC", "HAVING", "WHERE", "GROUP_BY", "AGGREGATE", "DISTINCT"],
  h2: ["TLP_WHERE"],
  hsqldb: ["WHERE", "NOREC"],
  mariadb: ["NOREC", "DQP"],
  materialize: ["QUERY_PARTITIONING", "NOREC", "PQS", "WHERE", "HAVING"],
  mysql: ["TLP_WHERE", "PQS", "CERT", "FUZZER", "DQP"],
  oceanbase: ["TLP_WHERE", "NoREC", "PQS"],
  postgres: ["QUERY_PARTITIONING", "NOREC", "PQS", "WHERE", "HAVING", "CERT", "FUZZER"],
  presto: ["NOREC", "HAVING", "WHERE", "GROUP_BY", "AGGREGATE", "DISTINCT", "QUERY_PARTITIONING"],
  questdb: ["WHERE"],
  sqlite3: ["NoREC", "PQS", "AGGREGATE", "WHERE", "DISTINCT", "GROUP_BY", 
    "HAVING", "FUZZER", "QUERY_PARTITIONING"], 
  tidb: ["QUERY_PARTITIONING", "HAVING", "WHERE", "CERT", "DQP"],
  ycql: ["FUZZER"],
  ysql: ["QUERY_PARTITIONING", "FUZZER", "CATALOG", "NOREC", "PQS", "HAVING"],
}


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
    delete: `${BASE_URL}/tests/deleteTest`,
  },
  db: {
    get: `${BASE_URL}/db/getDBConfigs`,
    create: `${BASE_URL}/db/createDBConfig`,
    delete: `${BASE_URL}/db/deleteDBConfig`,
    edit: `${BASE_URL}/db/editDBConfig`,
  },
};

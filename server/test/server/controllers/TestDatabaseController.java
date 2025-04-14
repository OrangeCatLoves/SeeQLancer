package server.controllers;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.sql.SQLException;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.fasterxml.jackson.databind.ObjectMapper;

import server.model.Database;
import server.services.BugService;
import server.services.DatabaseService;
import server.services.TestService;
import testutil.DatabaseBuilder;

@WebMvcTest(DatabaseController.class)
public class TestDatabaseController {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private DatabaseService databaseService;

    @MockBean
    private TestService testService;

    @MockBean
    private BugService bugService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    public void testCreateDBConfig_Success() throws Exception {
       Database database = DatabaseBuilder.DEFAULT_DATABASE;

       when(databaseService.createDatabase(any(Database.class))).thenReturn(database);

        mockMvc.perform(post("/api/db/createDBConfig")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(database)))
                .andExpect(status().isCreated())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Database created successfully"))
                .andExpect(jsonPath("$.data").exists())
                .andExpect(jsonPath("$.data.databaseId").value(1));
    }

    @Test
    public void testCreateDBConfig_ServiceException() throws Exception {
        Database database = DatabaseBuilder.DEFAULT_DATABASE;

        when(databaseService.createDatabase(any(Database.class))).
                thenThrow(new RuntimeException("Unexpected error occurred."));

        mockMvc.perform(post("/api/db/createDBConfig")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(database)))
                .andExpect(status().isInternalServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Error: Unexpected error occurred."));
    }

    @Test
    public void testCreateDBConfig_ContainsDefaultDB() throws Exception {
        Database database = DatabaseBuilder.DEFAULT_DATABASE;

        when(databaseService.createDatabase(any(Database.class)))
                .thenThrow(new SQLException("Default databases already exist, avoid creating one with the same name"));

        mockMvc.perform(post("/api/db/createDBConfig")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(database)))
                .andExpect(status().is5xxServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Error: Default databases " +
                        "already exist, avoid creating one with the same name"));
    }

    @Test
    public void testCreateDBConfig_FailToConnect() throws Exception {
        Database database = DatabaseBuilder.DEFAULT_DATABASE;

        when(databaseService.createDatabase(any(Database.class)))
                .thenThrow(new SQLException("Failed to connect to database"));

        mockMvc.perform(post("/api/db/createDBConfig")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(database)))
                .andExpect(status().is5xxServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Error: Failed to connect to database"));
    }

    @Test
    public void testGetDBConfigs_Success_DBConfigsExist() throws Exception {
        Database database1 = DatabaseBuilder.DEFAULT_DATABASE;
        Database database2 = DatabaseBuilder.h2_DATABASE;
        Database database3 = DatabaseBuilder.sqlite3_DATABASE;
        Database database4 = DatabaseBuilder.duckdb_DATABASE;

        List<Database> databases = List.of(database1, database2, database3, database4);

        when(databaseService.getAllDatabases()).thenReturn(databases);

        mockMvc.perform(get("/api/db/getDBConfigs")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Databases fetched successfully"))
                .andExpect(jsonPath("$.data[0].databaseId").value(1))
                .andExpect(jsonPath("$.data[1].databaseId").value(2))
                .andExpect(jsonPath("$.data[2].databaseId").value(3))
                .andExpect(jsonPath("$.data[3].databaseId").value(4));
    }

    @Test
    public void testGetDBConfigs_Success_NoDBConfigs() throws Exception {
        when(databaseService.getAllDatabases()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/db/getDBConfigs")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Databases fetched successfully"))
                .andExpect(jsonPath("$.data").isEmpty());
    }

    @Test
    public void testGetDBConfigs_ServiceException() throws Exception {
        when(databaseService.getAllDatabases()).thenThrow(new RuntimeException("Unexpected error occurred."));

        mockMvc.perform(get("/api/db/getDBConfigs")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isInternalServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message")
                        .value("Error: Unexpected error occurred."));
    }

    @Test
    public void testRunQueries_Success() throws Exception {
        Database database = DatabaseBuilder.DEFAULT_DATABASE;
        List<String> result = Arrays.asList("result 1", "result 2", "result 3");

        when(databaseService.runQueries(database.getDatabaseId(), "query requests")).thenReturn(result);

        mockMvc.perform(post("/api/db/runQueries/{databaseId}", database.getDatabaseId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(database)))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Queries ran successfully"))
                .andExpect(jsonPath("$.data").exists())
                .andExpect(jsonPath("$.data").isArray());
    }

    @Test
    public void testRunQueries_InvalidDBId() throws Exception {
        // invalid dbId of 1000
        Long invalidId = 1000L;

        when(databaseService.runQueries(eq(invalidId), any(String.class)))
                .thenThrow(new IllegalArgumentException("Invalid database ID"));

        mockMvc.perform(post("/api/db/runQueries/{databaseId}", invalidId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString("query request")))
                .andExpect(status().is5xxServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Error: Invalid database ID"));
    }

    @Test
    public void testRunQueries_FailToConnect() throws Exception {
        Database databaseToRun = DatabaseBuilder.DEFAULT_DATABASE;
        Long dbId = databaseToRun.getDatabaseId();

        when(databaseService.runQueries(eq(dbId), any(String.class)))
                .thenThrow(new SQLException("Failed to connect to database"));

        mockMvc.perform(post("/api/db/runQueries/{databaseId}", dbId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString("query request")))
                .andExpect(status().is5xxServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Error: Failed to connect to database"));
    }

    @Test
    public void testRunQueries_ServiceException() throws Exception {
        Database database = DatabaseBuilder.DEFAULT_DATABASE;

        when(databaseService.runQueries(database.getDatabaseId(), "query requests"))
                .thenThrow(new RuntimeException("Unexpected error occurred."));

        mockMvc.perform(post("/api/db/runQueries/{databaseId}", database.getDatabaseId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString("query requests")))
                .andExpect(status().isInternalServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Error: Unexpected error occurred."));
    }

    @Test
    public void testDeleteDBConfig_Success() throws Exception {
        Database databaseToDelete = DatabaseBuilder.h2_DATABASE;

        mockMvc.perform(delete("/api/db/deleteDBConfig/{databaseId}", databaseToDelete.getDatabaseId())
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Database deleted successfully"));
    }

    @Test
    public void testDeleteDBConfig_InvalidDBId() throws Exception {
        // invalid dbId of 1000
        doThrow(new IllegalArgumentException("Database not found: 1000"))
                .when(databaseService).deleteDatabase(1000L);

        mockMvc.perform(delete("/api/db/deleteDBConfig/{databaseId}", 1000)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().is5xxServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Error: Database not found: 1000"));
    }

    @Test
    public void testDeleteDBConfig_ServiceException() throws Exception {
        // assuming dbId of database to delete is 1
        doThrow(new RuntimeException("Unexpected error occurred.")).when(databaseService).deleteDatabase(eq(1L));

        mockMvc.perform(delete("/api/db/deleteDBConfig/{databaseId}", 1)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isInternalServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message")
                        .value("Error: Unexpected error occurred."));
    }

    @Test
    public void testEditDBConfig_Success() throws Exception {
        Database databaseToEdit = DatabaseBuilder.DEFAULT_DATABASE;
        Database updatedDatabase = DatabaseBuilder.UPDATED_DEFAULT_DATABASE;

        when(databaseService.updateDatabase(databaseToEdit.getDatabaseId(), updatedDatabase))
                .thenReturn(updatedDatabase);

        mockMvc.perform(put("/api/db/editDBConfig/{databaseId}", databaseToEdit.getDatabaseId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(databaseToEdit)))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Database edited successfully"));
    }


    @Test
    public void testEditDBConfig_InvalidDBId() throws Exception {
        Database databaseToEdit = DatabaseBuilder.DEFAULT_DATABASE;
        Long invalidId = 999L;

        when(databaseService.updateDatabase(eq(invalidId), any(Database.class)))
                .thenThrow(new IllegalArgumentException("Invalid database ID"));

        mockMvc.perform(put("/api/db/editDBConfig/{databaseId}", invalidId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(databaseToEdit)))
                .andExpect(status().isInternalServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Error: Invalid database ID"));
    }

    @Test
    public void testEditDBConfig_FailToConnect() throws Exception {
        Database databaseToEdit = DatabaseBuilder.DEFAULT_DATABASE;
        Long dbId = databaseToEdit.getDatabaseId();

        when(databaseService.updateDatabase(eq(dbId), any(Database.class)))
                .thenThrow(new SQLException("Failed to connect to database"));

        mockMvc.perform(put("/api/db/editDBConfig/{databaseId}", dbId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(databaseToEdit)))
                .andExpect(status().isInternalServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Error: Failed to connect to database"));
    }

}

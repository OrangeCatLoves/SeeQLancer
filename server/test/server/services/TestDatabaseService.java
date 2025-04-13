package server.services;

import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

import java.sql.SQLException;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import server.model.Database;
import server.repository.DatabaseRepository;
import server.repository.TestRepository;

@ExtendWith(MockitoExtension.class)
public class TestDatabaseService {

    @Mock
    private DatabaseRepository databaseRepository;

    @Mock
    private TestRepository testRepository;

    @Mock
    private Database databaseRequest;

    @Mock
    private Database existingDatabase;

    @InjectMocks
    private DatabaseService databaseService;

    /**
     * Tests the creation of a database.
     * @throws SQLException
     */
    @Test
    void testCreateDatabase_Success() throws SQLException {
        when(databaseRequest.testConnection()).thenReturn(true);
        when(databaseRepository.save(databaseRequest)).thenReturn(databaseRequest);

        when(databaseRequest.getTitle()).thenReturn("test");

        Database result = databaseService.createDatabase(databaseRequest);

        assertEquals(databaseRequest, result);
        verify(databaseRequest).testConnection();
        verify(databaseRepository).save(databaseRequest);
    }

    /**
     * Tests the creation of a database when the connection fails.
     */
    @Test
    void testCreateDatabase_Failure_Connection() {
        when(databaseRequest.testConnection()).thenReturn(false);

        when(databaseRequest.getTitle()).thenReturn("test");

        SQLException exception = assertThrows(SQLException.class,
                () -> databaseService.createDatabase(databaseRequest));
        assertEquals("Failed to connect to database", exception.getMessage());
        verify(databaseRequest).testConnection();
        verify(databaseRepository, never()).save(any());
    }

    /**
     * Tests the creation of a database when the title is null.
     */
    @Test
    void testGetAllDatabases() {
        List<Database> databases = Arrays.asList(mock(Database.class), mock(Database.class));
        when(databaseRepository.findAll()).thenReturn(databases);

        List<Database> result = databaseService.getAllDatabases();

        assertEquals(databases, result);
        verify(databaseRepository).findAll();
    }

    /**
     * Tests the deletion of a database.
     */
    @Test
    void testDeleteDatabase_Success() {
        Long id = 1L;
        when(databaseRepository.existsById(id)).thenReturn(true);

        databaseService.deleteDatabase(id);

        verify(databaseRepository).existsById(id);
        verify(databaseRepository).deleteById(id);
    }

    /**
     * Tests the deletion of a database when the ID is not found.
     */
    @Test
    void testDeleteDatabase_NotFound() {
        Long id = 1L;
        when(databaseRepository.existsById(id)).thenReturn(false);

        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class,
                () -> databaseService.deleteDatabase(id));
        assertEquals("Database not found: " + id, exception.getMessage());
        verify(databaseRepository).existsById(id);
        verify(databaseRepository, never()).deleteById(any());
    }

    /**
     * Tests the update of a database.
     * @throws SQLException
     */
    @Test
    void testUpdateDatabase_Success() throws SQLException {
        Long id = 1L;
        Database returnedDatabase = mock(Database.class);

        when(databaseRepository.findById(id)).thenReturn(Optional.of(existingDatabase));
        when(databaseRequest.testConnection()).thenReturn(true);
        // Stub getters on databaseRequest
        when(databaseRequest.getTitle()).thenReturn("New Title");
        when(databaseRequest.getDbms()).thenReturn("Postgres");
        when(databaseRequest.getHostname()).thenReturn("localhost");
        when(databaseRequest.getPort()).thenReturn("5432");
        when(databaseRequest.getUsername()).thenReturn("user");
        when(databaseRequest.getPassword()).thenReturn("pass");

        when(databaseRepository.save(existingDatabase)).thenReturn(returnedDatabase);

        Database result = databaseService.updateDatabase(id, databaseRequest);

        assertEquals(returnedDatabase, result);

        verify(databaseRepository).findById(id);
        verify(databaseRequest).testConnection();
        verify(existingDatabase).setTitle("New Title");
        verify(existingDatabase).setDbms("Postgres");
        verify(existingDatabase).setHostname("localhost");
        verify(existingDatabase).setPort("5432");
        verify(existingDatabase).setUsername("user");
        verify(existingDatabase).setPassword("pass");
        verify(databaseRepository).save(existingDatabase);
    }

    /**
     * Tests the update of a database when the ID is not found.
     */
    @Test
    void testUpdateDatabase_NotFound() {
        Long id = 1L;
        when(databaseRepository.findById(id)).thenReturn(Optional.empty());

        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class,
                () -> databaseService.updateDatabase(id, databaseRequest));
        assertEquals("Invalid database ID", exception.getMessage());
        verify(databaseRepository).findById(id);
        verify(databaseRequest, never()).testConnection();
    }

    /**
     * Tests the update of a database when the connection fails.
     * @throws SQLException
     */
    @Test
    void testUpdateDatabase_Failure_Connection() throws SQLException {
        Long id = 1L;
        when(databaseRepository.findById(id)).thenReturn(Optional.of(existingDatabase));
        when(databaseRequest.testConnection()).thenReturn(false);

        SQLException exception = assertThrows(SQLException.class,
                () -> databaseService.updateDatabase(id, databaseRequest));
        assertEquals("Failed to connect to database", exception.getMessage());

        verify(databaseRepository).findById(id);
        verify(databaseRequest).testConnection();
        verify(databaseRepository, never()).save(any());
    }

    /**
     * Tests the creation of a database when the title is one of the default titles.
     * @throws SQLException
     */
    @Test
    void testCreateDatabase_Failure_DefaultTitle() throws SQLException {
        // Set the title to one of the default titles, in this case "default duckdb".
        when(databaseRequest.getTitle()).thenReturn("default duckdb");

        // Expect that calling createDatabase() will throw a SQLException with the appropriate message.
        SQLException exception = assertThrows(SQLException.class,
                () -> databaseService.createDatabase(databaseRequest));
        assertEquals("Default databases already exist, avoid creating one with the same name", exception.getMessage());

        // Verify that testConnection() is not even called.
        verify(databaseRequest, never()).testConnection();
        
        // Verify that the save operation is never invoked.
        verify(databaseRepository, never()).save(any());
    }
}

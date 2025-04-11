package server;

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
import server.services.DatabaseService;

@ExtendWith(MockitoExtension.class)
public class TestDatabaseService {

    @Mock
    private DatabaseRepository databaseRepository;

    @Mock
    private Database databaseRequest;

    @Mock
    private Database existingDatabase;

    @InjectMocks
    private DatabaseService databaseService;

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

    @Test
    void testGetAllDatabases() {
        List<Database> databases = Arrays.asList(mock(Database.class), mock(Database.class));
        when(databaseRepository.findAll()).thenReturn(databases);

        List<Database> result = databaseService.getAllDatabases();

        assertEquals(databases, result);
        verify(databaseRepository).findAll();
    }

    @Test
    void testDeleteDatabase_Success() {
        Long id = 1L;
        when(databaseRepository.existsById(id)).thenReturn(true);

        databaseService.deleteDatabase(id);

        verify(databaseRepository).existsById(id);
        verify(databaseRepository).deleteById(id);
    }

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
}

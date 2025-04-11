package server;

import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

import java.util.Arrays;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import server.model.Label;
import server.repository.LabelRepository;
import server.repository.BugRepository;
import server.services.LabelService;

@ExtendWith(MockitoExtension.class)
public class TestLabelService {

    @Mock
    private LabelRepository labelRepository;

    @Mock
    private BugRepository bugRepository;

    @Mock
    private Label label;

    @InjectMocks
    private LabelService labelService;

    /**
     * Tests the creation of a label.
     */
    @Test
    void testCreateLabel() {
        when(labelRepository.save(label)).thenReturn(label);

        Label result = labelService.createLabel(label);

        assertEquals(label, result);
        verify(labelRepository).save(label);
    }

    /**
     * Tests the retrieval of all label
     */
    @Test
    void testGetAllLabels() {
        List<Label> labels = Arrays.asList(mock(Label.class), mock(Label.class));
        when(labelRepository.findAll()).thenReturn(labels);

        List<Label> result = labelService.getAllLabels();

        assertEquals(labels, result);
        verify(labelRepository).findAll();
    }

    /**
     * Tests the deletion of a label.
     */
    @Test
    void testDeleteLabel_Success() {
        Long id = 1L;
        when(labelRepository.existsById(id)).thenReturn(true);

        labelService.deleteLabel(id);

        verify(labelRepository).existsById(id);
        verify(bugRepository).clearLabelReference(id);
        verify(labelRepository).deleteById(id);
    }

    /**
     * Tests the deletion of a label when it is not found.
     */
    @Test
    void testDeleteLabel_NotFound() {
        Long id = 1L;
        when(labelRepository.existsById(id)).thenReturn(false);

        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class,
                () -> labelService.deleteLabel(id));
        assertEquals("Label not found: " + id, exception.getMessage());

        verify(labelRepository).existsById(id);
        verify(bugRepository, never()).clearLabelReference(anyLong());
        verify(labelRepository, never()).deleteById(anyLong());
    }
}

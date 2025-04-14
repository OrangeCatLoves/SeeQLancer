package server.services;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.fail;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.mockito.ArgumentMatchers.any;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import server.model.Bug;
import server.model.BugRequest;
import server.model.BugResponse;
import server.model.BugStatus;
import server.model.Severity;
import server.repository.BugRepository;
import server.repository.LabelRepository;
import testutil.BugBuilder;
import testutil.LabelBuilder;

@ExtendWith(MockitoExtension.class)
public class TestBugService {

    @Mock
    private BugRepository bugRepository;

    @Mock
    private LabelRepository labelRepository;

    @InjectMocks
    private BugService bugService;

    /**
     * * Tests the creation of a bug report.
     */
    @Test
    public void testCreateBugReport() {
        Bug bug = new BugBuilder().build();

        // Simulates repository saving the bug
        when(bugRepository.save(any(Bug.class))).thenAnswer(invocation -> {
            Bug savedBug = invocation.getArgument(0);

            // Setting Bug Id to simulate database auto generated bugId
            savedBug.setBugId(BugBuilder.DEFAULT_BUGID);

            return savedBug;
        });

        Bug savedBug = bugService.createBugReport(bug);

        assertNotNull(savedBug);
        assertEquals(BugBuilder.DEFAULT_BUGID, savedBug.getBugId());
        assertEquals(BugBuilder.DEFAULT_BUGNAME, savedBug.getBugName());
        assertEquals(BugBuilder.DEFAULT_SEVERITY, savedBug.getSeverity());
        assertEquals(BugBuilder.DEFAULT_BUGSTATUS, savedBug.getStatus());
        assertEquals(BugBuilder.DEFAULT_STACKTRACE, savedBug.getStackTrace());
        assertEquals(BugBuilder.DEFAULT_TIME, savedBug.getTime());
        assertEquals(BugBuilder.DEFAULT_SEEDVALUE, savedBug.getSeedValue());

        verify(bugRepository).save(bug);
    }

    /**
     * Gets all bugs from the repository and checks that they are returned correctly.
     */
    @Test
    public void testGetAllBugs() {
        List<Bug> bugList = Arrays.asList(BugBuilder.DEFAULT_BUG, BugBuilder.VALID_BUG_2, BugBuilder.VALID_BUG_3);

        // Simulates repository finding all bugs
        when(bugRepository.findAll()).thenReturn(bugList);

        List<Bug> result = bugService.getAllBugs();

        assertEquals(3, result.size());
        assertEquals(BugBuilder.DEFAULT_BUG, result.get(0));
        assertEquals(BugBuilder.VALID_BUG_2, result.get(1));
        assertEquals(BugBuilder.VALID_BUG_3, result.get(2));

        assertEquals(BugBuilder.DEFAULT_SEVERITY, result.get(0).getSeverity());
        assertEquals(BugStatus.RESOLVED, result.get(2).getStatus());

        verify(bugRepository).findAll();
    }

    /**
     * Tests the creation of bug responses from a list of bugs.
     */
    @Test
    public void testCreateBugResponses() {
        Bug bug1 = BugBuilder.DEFAULT_BUG;
        Bug bug2 = BugBuilder.VALID_BUG_2;
        Bug bug3 = BugBuilder.VALID_BUG_3;

        List<Bug> bugList = Arrays.asList(bug1, bug2, bug3);
        List<BugResponse> bugResponses = bugService.createBugResponses(bugList);

        assertEquals(3, bugResponses.size());

        // Check that each bug is correctly converted to a BugResponse
        BugResponse bugResponse1 = bugResponses.get(0);
        assertEquals(bugResponse1.bugId, bug1.getBugId());
        assertEquals(bugResponse1.bugTitle, bug1.getBugName());
        assertEquals(bugResponse1.testId, bug1.getTest().getTestId());
        assertEquals(bugResponse1.testTitle, bug1.getTest().getTestName());
        assertEquals(bugResponse1.isActive ? BugStatus.UNRESOLVED : BugStatus.RESOLVED, bug1.getStatus());
        assertEquals(bugResponse1.severity, bug1.getSeverity());
        assertEquals(bugResponse1.label, bug1.getBugLabel());

        BugResponse bugResponse2 = bugResponses.get(1);
        assertEquals(bugResponse2.bugId, bug2.getBugId());
        assertEquals(bugResponse2.bugTitle, bug2.getBugName());
        assertEquals(bugResponse2.testId, bug2.getTest().getTestId());
        assertEquals(bugResponse2.testTitle, bug2.getTest().getTestName());
        assertEquals(bugResponse2.isActive ? BugStatus.UNRESOLVED : BugStatus.RESOLVED, bug2.getStatus());
        assertEquals(bugResponse2.severity, bug2.getSeverity());
        assertEquals(bugResponse2.label, bug2.getBugLabel());

        BugResponse bugResponse3 = bugResponses.get(2);
        assertEquals(bugResponse3.bugId, bug3.getBugId());
        assertEquals(bugResponse3.bugTitle, bug3.getBugName());
        assertEquals(bugResponse3.testId, bug3.getTest().getTestId());
        assertEquals(bugResponse3.testTitle, bug3.getTest().getTestName());
        assertEquals(bugResponse3.isActive ? BugStatus.UNRESOLVED : BugStatus.RESOLVED, bug3.getStatus());
        assertEquals(bugResponse3.severity, bug3.getSeverity());
        assertEquals(bugResponse3.label, bug3.getBugLabel());
    }

    /**
     * Tests the conversion of a single bug to a bug response.
     */
    @Test
    public void testGetBug() {
        Bug bug1 = BugBuilder.DEFAULT_BUG;
        Bug bug2 = BugBuilder.VALID_BUG_2;
        Bug bug3 = BugBuilder.VALID_BUG_3;

        // bug 1
        when(bugRepository.findById(BugBuilder.DEFAULT_BUGID)).thenReturn(Optional.of(bug1));
        BugResponse bugResponse1 = bugService.getBug(BugBuilder.DEFAULT_BUGID);

        assertNotNull(bugResponse1);
        assertEquals(bugResponse1.bugId, bug1.getBugId());
        assertEquals(bugResponse1.bugTitle, bug1.getBugName());
        assertEquals(bugResponse1.testId, bug1.getTest().getTestId());
        assertEquals(bugResponse1.testTitle, bug1.getTest().getTestName());
        assertEquals(bugResponse1.isActive ? BugStatus.UNRESOLVED : BugStatus.RESOLVED, bug1.getStatus());
        assertEquals(bugResponse1.severity, bug1.getSeverity());
        assertEquals(bugResponse1.label, bug1.getBugLabel());
        assertEquals(bugResponse1.queries, bug1.getQueries());
        assertEquals(bugResponse1.stackTrace, bug1.getStackTrace());
        assertEquals(bugResponse1.schema, bug1.getSchema());
        verify(bugRepository).findById(bug1.getBugId());


        // bug 2
        when(bugRepository.findById(BugBuilder.VALID_BUG_2.getBugId())).thenReturn(Optional.of(bug2));
        BugResponse bugResponse2 = bugService.getBug(BugBuilder.VALID_BUG_2.getBugId());

        assertNotNull(bugResponse2);
        assertEquals(bugResponse2.bugId, bug2.getBugId());
        assertEquals(bugResponse2.bugTitle, bug2.getBugName());
        assertEquals(bugResponse2.testId, bug2.getTest().getTestId());
        assertEquals(bugResponse2.testTitle, bug2.getTest().getTestName());
        assertEquals(bugResponse2.isActive ? BugStatus.UNRESOLVED : BugStatus.RESOLVED, bug2.getStatus());
        assertEquals(bugResponse2.severity, bug2.getSeverity());
        assertEquals(bugResponse2.label, bug2.getBugLabel());
        assertEquals(bugResponse2.queries, bug2.getQueries());
        assertEquals(bugResponse2.stackTrace, bug2.getStackTrace());
        assertEquals(bugResponse2.schema, bug2.getSchema());
        verify(bugRepository).findById(bug2.getBugId());

        // bug 3
        when(bugRepository.findById(BugBuilder.VALID_BUG_3.getBugId())).thenReturn(Optional.of(bug3));
        BugResponse bugResponse3 = bugService.getBug(BugBuilder.VALID_BUG_3.getBugId());

        assertNotNull(bugResponse3);
        assertEquals(bugResponse3.bugId, bug3.getBugId());
        assertEquals(bugResponse3.bugTitle, bug3.getBugName());
        assertEquals(bugResponse3.testId, bug3.getTest().getTestId());
        assertEquals(bugResponse3.testTitle, bug3.getTest().getTestName());
        assertEquals(bugResponse3.isActive ? BugStatus.UNRESOLVED : BugStatus.RESOLVED, bug3.getStatus());
        assertEquals(bugResponse3.severity, bug3.getSeverity());
        assertEquals(bugResponse3.label, bug3.getBugLabel());
        assertEquals(bugResponse3.queries, bug3.getQueries());
        assertEquals(bugResponse3.stackTrace, bug3.getStackTrace());
        assertEquals(bugResponse3.schema, bug3.getSchema());
        verify(bugRepository).findById(bug3.getBugId());
    }

    /**
     * Tests the retrieval of a bug with an invalid ID.
     */
    @Test
    public void testGetBugInvalidId() {
        when(bugRepository.findById(100L)).thenReturn(Optional.empty());

        Exception exception = assertThrows(IllegalArgumentException.class, () -> bugService.getBug(100L));
        assertEquals("Invalid bug ID", exception.getMessage());
    }
    
    /**
     * Tests the update of a bug with all some empty fields.
     */
    @Test
    public void testUpdateBugAllFields_UpdateEmptyFields() {
        Bug emptyFieldsBug = BugBuilder.VALID_BUG_EMPTY_FIELDS;

        // simulate repository lookup for bug
        when(bugRepository.findById(emptyFieldsBug.getBugId())).thenReturn(Optional.of(emptyFieldsBug));

        // simulate label lookup to return expected label
        when(labelRepository.findById(LabelBuilder.DEFAULT_LABELID)).thenReturn(Optional.of(LabelBuilder.DEFAULT_LABEL));

        // when saving into repository, return the updated bug
        when(bugRepository.save(any(Bug.class))).thenAnswer(invocation -> invocation.getArgument(0));

        BugRequest updateRequest = new BugRequest("bug", true, LabelBuilder.DEFAULT_LABELID, "LOW");

        Bug updatedBug = bugService.updateBug("99", updateRequest);

        assertEquals("bug", updatedBug.getBugName());
        assertEquals(BugStatus.UNRESOLVED, updatedBug.getStatus());
        assertEquals(Severity.LOW, updatedBug.getSeverity());
        assertEquals(LabelBuilder.DEFAULT_LABEL, updatedBug.getBugLabel());

        // Verify that the repository and label repository methods were invoked.
        verify(bugRepository).findById(99L);
        verify(labelRepository).findById(LabelBuilder.DEFAULT_LABELID);
        verify(bugRepository).save(emptyFieldsBug);
    }

    /**
     * Tests the update of a bug with all fields filled.
     */
    @Test
    public void testUpdateBugAllFields_UpdateFilledFields() {
        Bug filledFieldsBug = BugBuilder.DEFAULT_BUG;

        // simulate repository lookup for bug
        when(bugRepository.findById(filledFieldsBug.getBugId())).thenReturn(Optional.of(filledFieldsBug));

        // simulate label lookup to return expected label
        when(labelRepository.findById(LabelBuilder.VALID_LABEL_2.getLabelId()))
                .thenReturn(Optional.of(LabelBuilder.VALID_LABEL_2));

        // when saving into repository, return the updated bug
        when(bugRepository.save(any(Bug.class))).thenAnswer(invocation -> invocation.getArgument(0));

        BugRequest updateRequest = new BugRequest("new title", false,
                LabelBuilder.VALID_LABEL_2.getLabelId(), "HIGH");

        Bug updatedBug = bugService.updateBug("1", updateRequest);

        assertEquals("new title", updatedBug.getBugName());
        assertEquals(BugStatus.RESOLVED, updatedBug.getStatus());
        assertEquals(Severity.HIGH, updatedBug.getSeverity());
        assertEquals(LabelBuilder.VALID_LABEL_2, updatedBug.getBugLabel());

        // Verify that the repository and label repository methods were invoked.
        verify(bugRepository).findById(1L);
        verify(labelRepository).findById(LabelBuilder.VALID_LABEL_2.getLabelId());
        verify(bugRepository).save(filledFieldsBug);
    }

    /**
     * Tests passing an invalid (non-numeric) bug ID string.
     */
    @Test
    public void testUpdateBug_InvalidBugIdFormat() {
        // Creates a BugRequest (the details won't be used as the bugId format is invalid).
        BugRequest request = new BugRequest("Any Bug", true, null, "LOW");

        Exception exception = assertThrows(IllegalArgumentException.class, () -> {
            bugService.updateBug("abc", request);
        });
        assertEquals("Invalid bug ID", exception.getMessage());
    }

    /**
     * Tests bug that does not exist in the repository.
     */
    @Test
    public void testUpdateBug_BugNotFound() {
        // Valid numeric bug ID string, but repository returns empty.
        when(bugRepository.findById(999L)).thenReturn(Optional.empty());
        BugRequest request = new BugRequest("Any Bug", true, null, "MEDIUM");

        Exception exception = assertThrows(IllegalArgumentException.class, () -> {
            bugService.updateBug("999", request);
        });
        assertEquals("Invalid bug ID", exception.getMessage());
    }

    /**
     * Tests labelId does not exist in Label repository.
     */
    @Test
    public void testUpdateBug_LabelNotFound() {
        Bug bug = BugBuilder.VALID_BUG_EMPTY_FIELDS;

        when(bugRepository.findById(bug.getBugId())).thenReturn(Optional.of(bug));

        // Simulates no label found for the provided labelId
        when(labelRepository.findById(999L)).thenReturn(Optional.empty());

        // Creates a BugRequest that includes an invalid labelId
        BugRequest request = new BugRequest("Updated Bug", true, 999L, "MEDIUM");

        Exception exception = assertThrows(IllegalArgumentException.class, () -> {
            bugService.updateBug("99", request);
        });
        assertEquals("Label ID not found: 999", exception.getMessage());
    }

    /**
     * Tests null labelId.
     */
    @Test
    public void testUpdateBug_NullLabel() {
        Bug bug = BugBuilder.VALID_BUG_EMPTY_FIELDS;

        when(bugRepository.findById(bug.getBugId())).thenReturn(Optional.of(bug));

        when(bugRepository.save(any(Bug.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Creates a BugRequest that includes a null labelId
        BugRequest updateRequest = new BugRequest("Updated Bug", true, null, "MEDIUM");

        Bug updatedBug = bugService.updateBug("99", updateRequest);

        assertEquals("Updated Bug", updatedBug.getBugName());
        assertEquals(BugStatus.UNRESOLVED, updatedBug.getStatus());
        assertEquals(Severity.MEDIUM, updatedBug.getSeverity());
        assertEquals(null, updatedBug.getBugLabel());

        // Verify that the repository and label repository methods were invoked.
        verify(bugRepository).findById(99L);
        verify(bugRepository).save(updatedBug);
    }

    /**
     * Tests the deletion of a bug successfully.
     */
    @Test
    public void testDeleteBugSuccess() {
        when(bugRepository.existsById(7L)).thenReturn(true);

        bugService.deleteBug(7L);

        verify(bugRepository).existsById(7L);
        verify(bugRepository).deleteById(7L);
    }

    /**
     * Tests the deletion of a bug that does not exist in the repository.
     */
    @Test
    public void testDeleteBugInvalidBugId() {
        when(bugRepository.existsById(74L)).thenReturn(false);

        Exception exception = assertThrows(IllegalArgumentException.class, () -> {
            bugService.deleteBug(74L);
        });
        assertEquals("Bug not found: 74", exception.getMessage());
    }
}

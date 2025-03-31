package server;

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

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import server.model.Bug;
import server.model.BugResponse;
import server.model.BugStatus;
import server.model.Severity;
import server.repository.BugRepository;
import server.repository.LabelRepository;
import server.services.BugService;
import testutil.BugBuilder;

@ExtendWith(MockitoExtension.class)
public class TestBugService {

    @Mock
    private BugRepository bugRepository;

    @Mock
    private LabelRepository labelRepository;

    @InjectMocks
    private BugService bugService;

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


    }




}

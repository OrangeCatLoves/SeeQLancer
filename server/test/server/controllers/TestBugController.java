package server.controllers;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Arrays;
import java.util.List;

import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.FilterType;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import server.model.Bug;
import server.model.BugRequest;
import server.model.BugResponse;
import server.services.BugService;
import server.services.TestService;
import testutil.BugBuilder;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(controllers = BugController.class,
    excludeFilters = @ComponentScan.Filter(type = FilterType.ASSIGNABLE_TYPE, classes = server.Main.class))
public class TestBugController {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private BugService bugService;
    
    @MockBean
    private TestService testService;

    @Autowired
    private ObjectMapper objectMapper;

    /**
     * Tests reporting a bug successfully.
     * Uses a valid bug entry from BugBuilder as input and simulates returning another valid bug.
     */
    @Test
    public void testReportBugSuccess() throws Exception {
        // Use a valid bug with empty fields as input (simulate creation)
        Bug inputBug = BugBuilder.VALID_BUG_EMPTY_FIELDS;
        // Simulate the service returning a valid bug with an assigned ID
        Bug savedBug = BugBuilder.VALID_BUG_2;

        Mockito.when(bugService.createBugReport(any(Bug.class))).thenReturn(savedBug);

        mockMvc.perform(post("/api/bugs/reportBug")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(inputBug)))
                .andExpect(status().isCreated());
    }

    /**
     * Tests reporting a bug when an error occurs.
     */
    @Test
    public void testReportBugError() throws Exception {
        Bug inputBug = BugBuilder.VALID_BUG_EMPTY_FIELDS;
        Mockito.when(bugService.createBugReport(any(Bug.class)))
                .thenThrow(new RuntimeException("Simulated error"));

        mockMvc.perform(post("/api/bugs/reportBug")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(inputBug)))
                .andExpect(status().isInternalServerError());
    }

    /**
     * Tests editing a bug successfully.
     * Uses VALID_BUG_3 as the updated bug.
     */
    @Test
    public void testEditBugSuccess() throws Exception {
        String bugId = "2";
        BugRequest bugRequest = new BugRequest("Edited Bug Title", true, 10L, "CRITICAL");
        Bug updatedBug = BugBuilder.VALID_BUG_3;

        Mockito.when(bugService.updateBug(eq(bugId), any(BugRequest.class))).thenReturn(updatedBug);

        mockMvc.perform(put("/api/bugs/editBug/" + bugId)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(bugRequest)))
                .andExpect(status().isOk());
    }

    /**
     * Tests editing a bug when an error occurs.
     */
    @Test
    public void testEditBugError() throws Exception {
        String bugId = "2";
        BugRequest bugRequest = new BugRequest("Edited Bug Error", true, 10L, "CRITICAL");

        Mockito.when(bugService.updateBug(eq(bugId), any(BugRequest.class)))
                .thenThrow(new RuntimeException("Simulated edit error"));

        mockMvc.perform(put("/api/bugs/editBug/" + bugId)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(bugRequest)))
                .andExpect(status().isInternalServerError());
    }

    /**
     * Tests fetching all bugs when an error occurs.
     */
    @Test
    public void testGetAllBugsError() throws Exception {
        Mockito.when(bugService.getAllBugs()).thenThrow(new RuntimeException("Simulated getAll error"));

        mockMvc.perform(get("/api/bugs/getBugs")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isInternalServerError());
    }

    /**
     * Tests fetching a specific bug when an error occurs.
     */
    @Test
    public void testGetBugError() throws Exception {
        Long bugId = 1L;
        Mockito.when(bugService.getBug(bugId)).thenThrow(new RuntimeException("Simulated error"));

        mockMvc.perform(get("/api/bugs/getBug/" + bugId)
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isInternalServerError());
    }

    /**
     * Tests deleting a bug successfully.
     */
    @Test
    public void testDeleteBugSuccess() throws Exception {
        Long bugId = 1L;
        Mockito.doNothing().when(bugService).deleteBug(bugId);

        mockMvc.perform(delete("/api/bugs/deleteBug/" + bugId)
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }

    /**
     * Tests deleting a bug when an error occurs.
     */
    @Test
    public void testDeleteBugError() throws Exception {
        Long bugId = 1L;
        Mockito.doThrow(new RuntimeException("Simulated error")).when(bugService).deleteBug(bugId);

        mockMvc.perform(delete("/api/bugs/deleteBug/" + bugId)
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isInternalServerError());
    }

    /**
     * Tests fetching all bugs successfully.
     */
    @Test
    public void testGetAllBugsSuccess() throws Exception {
        // Mocking bugService to return a list of bugs
        List<Bug> bugs = Arrays.asList(BugBuilder.VALID_BUG_2, BugBuilder.VALID_BUG_3);
        List<BugResponse> bugResponses = Arrays.asList(new BugResponse(BugBuilder.VALID_BUG_2), new BugResponse(BugBuilder.VALID_BUG_3));
        
        Mockito.when(bugService.getAllBugs()).thenReturn(bugs);
        Mockito.when(bugService.createBugResponses(bugs)).thenReturn(bugResponses);

        // Perform the GET request
        mockMvc.perform(get("/api/bugs/getBugs")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").isArray())  // Ensure the response is an array
                .andExpect(jsonPath("$.data.length()").value(2)); // Ensure the length is 2 (the number of bugs mocked)
    }

    /**
     * Tests fetching a specific bug successfully.
     */
    @Test
    public void testGetBugSuccess() throws Exception {
        Long bugId = 1L;
        BugResponse bugResponse = new BugResponse(BugBuilder.VALID_BUG_2);

        // Mocking bugService to return a specific bug
        Mockito.when(bugService.getBug(bugId)).thenReturn(bugResponse);

        // Perform the GET request for the specific bug
        mockMvc.perform(get("/api/bugs/getBug/" + bugId)
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").exists()) // Ensure the bug data exists
                .andExpect(jsonPath("$.data.bugTitle").value("test bug 2")); // Ensure correct bug data is returned
    }
}

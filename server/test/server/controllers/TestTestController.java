package server.controllers;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Collections;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.fasterxml.jackson.databind.ObjectMapper;

import server.model.TestRequest;
import server.model.TestResponse;
import server.services.BugService;
import server.services.TestService;
import testutil.TestBuilder;
import testutil.TestRequestBuilder;

@WebMvcTest(TestController.class)
public class TestTestController {

        @Autowired
        private MockMvc mockMvc;

        @MockBean
        private TestService testService;

        @MockBean
        private BugService bugService;

        @Autowired
        private ObjectMapper objectMapper;

        @Test
        public void testCreateAndStartTest_Success() throws Exception {
                TestRequest testRequest = TestRequestBuilder.DEFAULT_TEST_REQUEST;
                server.model.Test test = TestBuilder.DEFAULT_TEST;

                // When the service is called with the TestRequest, return the test.
                when(testService.createNewTestSession(any(TestRequest.class))).thenReturn(test);

                mockMvc.perform(post("/api/tests/createAndStartTest")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(testRequest)))
                                .andExpect(status().isCreated())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(true))
                                .andExpect(jsonPath("$.message").value("Test created and started successfully"))
                                .andExpect(jsonPath("$.data").exists())
                                .andExpect(jsonPath("$.data.testId").value(1));
        }

        @Test
        public void testCreateAndStartTest_ServiceException() throws Exception {
                TestRequest testRequest = TestRequestBuilder.DEFAULT_TEST_REQUEST;

                when(testService.createNewTestSession(any(TestRequest.class)))
                                .thenThrow(new RuntimeException("Unexpected error occurred."));

                mockMvc.perform(post("/api/tests/createAndStartTest")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(testRequest)))
                                .andExpect(status().isInternalServerError())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(false))
                                .andExpect(jsonPath("$.message").value("Error: Unexpected error occurred."));
        }

        @Test
        public void testStartTest_Success() throws Exception {
                TestRequest runningTestRequest = TestRequestBuilder.RUNNING_TEST_TEST_REQUEST;
                server.model.Test runningTest = TestBuilder.RUNNING_TEST;

                when(testService.startTest(runningTestRequest.getDatabaseId())).thenReturn(runningTest);

                mockMvc.perform(post("/api/tests/startTest/{testId}", runningTestRequest.getDatabaseId())
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(runningTest)))
                                .andExpect(status().is2xxSuccessful())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(true))
                                .andExpect(jsonPath("$.message").value("Test started successfully"));
        }

        @Test
        public void testStartTest_InvalidTestId() throws Exception {
                TestRequest invalidTestRequest = TestRequestBuilder.INVALID_DATABASEID_TEST_REQUEST;

                when(testService.startTest(invalidTestRequest.getDatabaseId()))
                                .thenThrow(new IllegalArgumentException(
                                                "Test ID not found: " + invalidTestRequest.getDatabaseId()));

                mockMvc.perform(post("/api/tests/startTest/{testId}", invalidTestRequest.getDatabaseId())
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(invalidTestRequest)))
                                .andExpect(status().is5xxServerError())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(false))
                                .andExpect(jsonPath("$.message").value("Error: Test ID not found: 1000"));
        }

        @Test
        public void testStartTest_ServiceException() throws Exception {
                TestRequest runningTestRequest = TestRequestBuilder.RUNNING_TEST_TEST_REQUEST;

                when(testService.startTest(runningTestRequest.getDatabaseId()))
                                .thenThrow(new RuntimeException("Unexpected error occurred."));

                mockMvc.perform(post("/api/tests/startTest/{testId}", runningTestRequest.getDatabaseId())
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(runningTestRequest)))
                                .andExpect(status().isInternalServerError())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(false))
                                .andExpect(jsonPath("$.message").value("Error: Unexpected error occurred."));
        }

        @Test
        public void testGetTests_Success_TestsExist() throws Exception {
                server.model.Test test1 = TestBuilder.DEFAULT_TEST;
                server.model.Test test2 = TestBuilder.VALID_TEST_2;
                server.model.Test test3 = TestBuilder.VALID_TEST_NOENDDATETIME;

                TestResponse testResponse1 = new TestResponse(test1);
                TestResponse testResponse2 = new TestResponse(test2);
                TestResponse testResponse3 = new TestResponse(test3);

                List<TestResponse> responses = List.of(testResponse1, testResponse2, testResponse3);

                when(testService.getAllTests()).thenReturn(responses);

                mockMvc.perform(get("/api/tests/getTests")
                                .contentType(MediaType.APPLICATION_JSON))
                                .andExpect(status().isOk())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(true))
                                .andExpect(jsonPath("$.message").value("Tests fetched successfully"))
                                .andExpect(jsonPath("$.data[0].testId").value(1))
                                .andExpect(jsonPath("$.data[1].testId").value(2))
                                .andExpect(jsonPath("$.data[2].testId").value(3));
        }

        @Test
        public void testGetTests_Success_NoTests() throws Exception {
                when(testService.getAllTests()).thenReturn(Collections.emptyList());

                mockMvc.perform(get("/api/tests/getTests")
                                .contentType(MediaType.APPLICATION_JSON))
                                .andExpect(status().isOk())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(true))
                                .andExpect(jsonPath("$.message").value("Tests fetched successfully"))
                                .andExpect(jsonPath("$.data").isEmpty());
        }

        @Test
        public void testGetTests_ServiceException() throws Exception {
                when(testService.getAllTests()).thenThrow(new RuntimeException("Unexpected error occurred."));

                mockMvc.perform(get("/api/tests/getTests")
                                .contentType(MediaType.APPLICATION_JSON))
                                .andExpect(status().isInternalServerError())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(false))
                                .andExpect(jsonPath("$.message").value("Database error: Unexpected error occurred."));
        }

        @Test
        public void testStopTest_Success() throws Exception {
                // assuming testId of test to stop is 1
                mockMvc.perform(post("/api/tests/stopTest/1")
                                .contentType(MediaType.APPLICATION_JSON))
                                .andExpect(status().isOk())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(true))
                                .andExpect(jsonPath("$.message").value("Test stopped successfully"));
        }

        @Test
        public void testStopTest_ServiceException() throws Exception {
                // assuming testId of test to stop is 1
                doThrow(new RuntimeException("Unexpected error occurred.")).when(testService).stopTest(eq(1L), any());

                mockMvc.perform(post("/api/tests/stopTest/1")
                                .contentType(MediaType.APPLICATION_JSON))
                                .andExpect(status().isInternalServerError())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(false))
                                .andExpect(jsonPath("$.message")
                                                .value("Database error: Unexpected error occurred."));
        }

        @Test
        public void testDeleteTest_Success() throws Exception {
                server.model.Test testToDelete = TestBuilder.DEFAULT_TEST;

                mockMvc.perform(delete("/api/tests/deleteTest/{testId}", testToDelete.getTestId())
                                .contentType(MediaType.APPLICATION_JSON))
                                .andExpect(status().isOk())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(true))
                                .andExpect(jsonPath("$.message").value("Test deleted successfully"));
        }

        @Test
        public void testDeleteTest_InvalidTestId() throws Exception {
                // invalid testId of 1000
                doThrow(new IllegalArgumentException("Test not found: 1000")).when(testService).deleteTest(1000L);

                mockMvc.perform(delete("/api/tests/deleteTest/{testId}", 1000)
                                .contentType(MediaType.APPLICATION_JSON))
                                .andExpect(status().is5xxServerError())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(false))
                                .andExpect(jsonPath("$.message").value("Database error: Test not found: 1000"));
        }

        @Test
        public void testDeleteTest_ServiceException() throws Exception {
                // assuming testId of test to delete is 1
                doThrow(new RuntimeException("Unexpected error occurred.")).when(testService).deleteTest(eq(1L));

                mockMvc.perform(delete("/api/tests/deleteTest/{testId}", 1)
                                .contentType(MediaType.APPLICATION_JSON))
                                .andExpect(status().isInternalServerError())
                                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                                .andExpect(jsonPath("$.success").value(false))
                                .andExpect(jsonPath("$.message")
                                                .value("Database error: Unexpected error occurred."));
        }

}

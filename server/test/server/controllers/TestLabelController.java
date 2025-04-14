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

import server.model.Label;
import server.services.BugService;
import server.services.LabelService;
import server.services.TestService;
import testutil.LabelBuilder;

@WebMvcTest(LabelController.class)
public class TestLabelController {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private LabelService labelService;

    @MockBean
    private TestService testService;

    @MockBean
    private BugService bugService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    public void testCreateLabel_Success() throws Exception {
        Label labelToCreate = LabelBuilder.DEFAULT_LABEL;

        when(labelService.createLabel(labelToCreate)).thenReturn(labelToCreate);

        mockMvc.perform(post("/api/labels/createLabel")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(labelToCreate)))
                .andExpect(status().isCreated())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Label created successfully"));
    }

    @Test
    public void testCreateLabel_ServiceException() throws Exception {
        Label labelToCreate = LabelBuilder.DEFAULT_LABEL;
        when(labelService.createLabel(any(Label.class))).thenThrow(new RuntimeException("Unexpected error occurred."));

        mockMvc.perform(post("/api/labels/createLabel")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(labelToCreate)))
                .andExpect(status().isInternalServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Database error: Unexpected error occurred."));
    }

    @Test
    public void testGetAllLabels_Success_LabelsExist() throws Exception {
        Label label1 = LabelBuilder.DEFAULT_LABEL;
        Label label2 = LabelBuilder.VALID_LABEL_2;
        Label label3 = LabelBuilder.VALID_LABEL_3;

        List<Label> labels = List.of(label1, label2, label3);

        when(labelService.getAllLabels()).thenReturn(labels);

        mockMvc.perform(get("/api/labels/getLabels")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Labels fetched successfully"))
                .andExpect(jsonPath("$.data[0].labelId").value(1))
                .andExpect(jsonPath("$.data[1].labelId").value(2))
                .andExpect(jsonPath("$.data[2].labelId").value(3));
    }

    @Test
    public void testGetAllLabels_Success_NoLabels() throws Exception {
        when(labelService.getAllLabels()).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/labels/getLabels")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Labels fetched successfully"))
                .andExpect(jsonPath("$.data").isEmpty());
    }

    @Test
    public void testGetAllLabels_ServiceException() throws Exception {
        when(labelService.getAllLabels()).thenThrow(new RuntimeException("Unexpected error occurred."));

        mockMvc.perform(get("/api/labels/getLabels")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isInternalServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message")
                        .value("Database error: Unexpected error occurred."));
    }

    @Test
    public void testDeleteLabel_Success() throws Exception {
        Label labelToDelete = LabelBuilder.VALID_LABEL_2;

        mockMvc.perform(delete("/api/labels/deleteLabel/{labelId}", labelToDelete.getLabelId())
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Label deleted successfully"));
    }

    @Test
    public void testDeleteLabel_InvalidLabelId() throws Exception {
        // invalid labelId of 1000
        doThrow(new IllegalArgumentException("Label not found: 1000")).when(labelService).deleteLabel(1000L);

        mockMvc.perform(delete("/api/labels/deleteLabel/{labelId}", 1000)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().is5xxServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Database error: Label not found: 1000"));
    }

    @Test
    public void testDeleteLabel_ServiceException() throws Exception {
        // assuming labelId of label to delete is 1
        doThrow(new RuntimeException("Unexpected error occurred.")).when(labelService).deleteLabel(eq(1L));

        mockMvc.perform(delete("/api/labels/deleteLabel/{labelId}", 1)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isInternalServerError())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message")
                        .value("Database error: Unexpected error occurred."));
    }

}

package server.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import server.model.Label;
import server.repository.LabelRepository;
import server.repository.BugRepository;

import java.util.List;

/**
 * Service for handling operations related to labels.
 */
@Service
public class LabelService {

    @Autowired
    private LabelRepository labelRepository;

    @Autowired
    private BugRepository bugRepository;

    /**
     * Creates and saves a new label.
     *
     * @param label Label entity to create.
     * @return Saved label entity.
     */
    public Label createLabel(Label label) {
        return labelRepository.save(label);
    }

    /**
     * Retrieves all labels.
     *
     * @return List of all labels.
     */
    public List<Label> getAllLabels() {
        return labelRepository.findAll();
    }

    /**
     * Deletes a label identified by its ID and clears label references in bugs.
     *
     * @param labelId ID of the label to delete.
     * @throws IllegalArgumentException If the label does not exist.
     */
    @Transactional
    public void deleteLabel(Long labelId) {
        if (!labelRepository.existsById(labelId)) {
            throw new IllegalArgumentException("Label not found: " + labelId);
        }
        // Remove existing references of label in bugs table
        bugRepository.clearLabelReference(labelId);
        labelRepository.deleteById(labelId);
    }
}

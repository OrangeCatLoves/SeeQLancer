package server.common.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import server.common.model.Label;
import server.common.repository.LabelRepository;
import server.common.repository.BugRepository;

import java.util.List;

@Service
public class LabelService {

    @Autowired
    private LabelRepository labelRepository;

    @Autowired
    private BugRepository bugRepository;

    public Label createLabel(Label label) {
        return labelRepository.save(label);
    }

    public List<Label> getAllLabels() {
        return labelRepository.findAll();
    }

    @Transactional
    public void deleteLabel(Long labelId) {
        if (!labelRepository.existsById(labelId)) {
            throw new IllegalArgumentException("Label not found: " + labelId);
        }
        // remove existing references of label in bugs table
        bugRepository.clearLabelReference(labelId);
        labelRepository.deleteById(labelId);
    }
}

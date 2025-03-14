package sqlancer.common.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import sqlancer.common.model.Label;
import sqlancer.common.repository.BugRepository;
import sqlancer.common.repository.LabelRepository;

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

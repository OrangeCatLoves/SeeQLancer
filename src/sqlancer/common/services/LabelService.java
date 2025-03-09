package sqlancer.common.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import sqlancer.common.model.Label;
import sqlancer.common.repository.LabelRepository;
import java.util.List;

@Service
public class LabelService {

    @Autowired
    private LabelRepository labelRepository;

    public Label createLabel(Label label) {
        return labelRepository.save(label);
    }

    public List<Label> getAllLabels() {
        return labelRepository.findAll();
    }

    public void deleteLabel(Long labelId) {
        if (!labelRepository.existsById(labelId)) {
            throw new IllegalArgumentException("Label not found: " + labelId);
        }
        labelRepository.deleteById(labelId);
    }
}

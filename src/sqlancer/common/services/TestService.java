package sqlancer.common.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import sqlancer.common.model.Test;
import sqlancer.common.repository.TestRepository;

@Service
public class TestService {

    @Autowired
    private TestRepository testRepository;

    @Transactional
    public Test createNewTestSession() {
        Test session = new Test(System.currentTimeMillis());
        return testRepository.save(session);
    }
}

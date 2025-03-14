package sqlancer.common.services;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import sqlancer.common.model.Test;
import sqlancer.common.repository.TestRepository;
import sqlancer.duckdb.DuckDBOracleFactory;

@Service
public class TestService {

    @Autowired
    private TestRepository testRepository;

    @Transactional
    public Test createNewTestSession() {
        System.out.println("[DEBUG] Creating new test session");

        Test session = new Test(LocalDateTime.now());
        return testRepository.save(session);
    }

    @Transactional
    public Test updateTestSession(Test session) {
        System.out.println("[DEBUG] Updating test session");
        return testRepository.save(session);
    }
}

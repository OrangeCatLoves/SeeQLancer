package sqlancer.common.services;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
//import sqlancer.common.model.Status;
import sqlancer.common.model.Test;
//import sqlancer.common.model.TestOracle;
import sqlancer.common.model.TestRequest;
import sqlancer.common.repository.TestRepository;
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
    public Test createTestAndRunTest(TestRequest testRequest) {
        System.out.println("[DEBUG] Creating and running test");
        // Create a Test object out of the testRequest
        //Test testObject = fromTestRequest(testRequest);
        // Implement the parsing of the command string here as well
        String command = CommandBuilder.buildCommand(testRequest);
        //return testRepository.save(testObject);
        return new Test();
    }

    // /**
    //  * Convert a TestRequest object to a Test object.
    //  *
    //  * @param request
    //  *
    //  * @return Test
    //  */
    // public static Test fromTestRequest(TestRequest request) {
    //     // Convert the oracle string to the corresponding TestOracle enum value.
    //     // Adjust the conversion as needed (for example, handling case sensitivity).
    //     TestOracle testOracle = TestOracle.valueOf(request.oracle.toUpperCase());
    //     // Set default values for fields not provided by TestRequest.
    //     String testName = request.testName;
    //     Long startTime = System.currentTimeMillis(); // using current time as startTime
    //     Long endTime = null; // endTime is not set initially
    //     Status status = Status.IN_PROGRESS; // default status
    //     long numSuccessfulActions = 0L;
    //     long numUnsuccessfulActions = 0L;
    //     int numBugs = 0;
    //     String dbms = request.dbms;
    //     return new Test(testName, startTime, endTime, status, numSuccessfulActions, numUnsuccessfulActions, numBugs,
    //             testOracle, dbms);
    // }
}

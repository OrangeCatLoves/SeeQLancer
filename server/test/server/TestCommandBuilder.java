package server;

import static org.junit.jupiter.api.Assertions.assertEquals;
import server.model.Database;
import server.model.Test;

public class TestCommandBuilder {

    @Test
    public void testBuildCommand() {
        Database db = new Database("TestDB", "mysql", "localhost", "3306", "user", "pass");
        Test testInstance = new Test("MyTest", "NOREC", 30, 100, 42, 4, db);

        String[] commandArray = CommandBuilder.buildCommand(testInstance);
        // Join the array into a single space-delimited string.
        String commandString = String.join(" ", commandArray);

        // Please check this.
        String expected = "--num-threads 4 --num-tries 100 --random-seed 42 --timeout-seconds 30 --use-reducer " +
                          "--host localhost --port 3306 --username user --password pass mysql --oracle NOREC";

        assertEquals(expected, commandString);
    }
}

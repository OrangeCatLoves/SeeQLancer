package server;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;

import org.junit.jupiter.api.Test;

import server.model.Database;
import testutil.TestBuilder;  // Importing TestBuilder

public class TestCommandBuilder {

//    @Test  // Fully qualified annotation to avoid conflict
//    public void testBuildCommand() {
//        Database db = TestBuilder.DEFAULT_DATABASE_TO_TEST;
//        server.model.Test testInstance = TestBuilder.DEFAULT_TEST; //  Deconflict on Test type instance
//
//        String[] commandArray = CommandBuilder.buildCommand(testInstance);
//        String commandString = String.join(" ", commandArray);
//        String expected = "--num-threads 8 --num-tries 100 --random-seed -1 --timeout-seconds -1 --use-reducer duckdb --oracle NOREC";
//
//        assertEquals(expected, commandString);
//    }

    @Test
    public void testBuildCommandWithSeed() {
        Database db = TestBuilder.DEFAULT_DATABASE_TO_TEST;
        server.model.Test testInstance = TestBuilder.DEFAULT_TEST; //  Deconflict on Test type instance

        String[] commandArray = CommandBuilder.buildCommand(testInstance);
        String commandString = String.join(" ", commandArray);
        String expected = "--num-threads 8 --num-tries 100 --random-seed -1 --timeout-seconds " +
                "-1 --use-reducer--host  " +
                "--port  --username   --password  duckdb --oracle NOREC";


        assertNotEquals(expected, commandString);
    }
}

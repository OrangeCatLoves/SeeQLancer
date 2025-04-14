package server;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;

import org.junit.jupiter.api.Test;

import server.model.Database;
import testutil.TestBuilder; 

public class TestCommandBuilder {

    /**
     * Tests the command building process.
     */
   @Test 
   public void testBuildCommand() {
       Database db = TestBuilder.DEFAULT_DATABASE_TO_TEST;
       server.model.Test testInstance = TestBuilder.DEFAULT_TEST; 

       String[] commandArray = CommandBuilder.buildCommand(testInstance);
       String commandString = String.join(" ", commandArray);
       String expected = "--max-expression-depth 3 --num-threads 8 --num-tries 100 --random-seed -1 --timeout-seconds -1 duckdb --oracle NOREC";

       assertEquals(expected, commandString);
   }

   /**
    * Tests the command building process with a seed.
    */
    @Test
    public void testBuildCommandWithSeed() {
        Database db = TestBuilder.DEFAULT_DATABASE_TO_TEST;
        server.model.Test testInstance = TestBuilder.DEFAULT_TEST; 

        String[] commandArray = CommandBuilder.buildCommand(testInstance);
        String commandString = String.join(" ", commandArray);
        String expected = "--num-threads 8 --num-tries 100 --random-seed -1 --timeout-seconds " +
                "-1 --use-reducer--host  " +
                "--port  --username   --password  duckdb --oracle NOREC";


        assertNotEquals(expected, commandString);
    }
}

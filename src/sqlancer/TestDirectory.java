package sqlancer;

import java.io.File;

public final class TestDirectory {

    // 🔥 Prevent instantiation (utility class)
    private TestDirectory() {
        throw new UnsupportedOperationException("Utility class");
    }

    public static void main(String[] args) {
        File logDir = new File("C:/Users/Low Wei Bin/Y2S2/CS3213-grp14/cs3213-grp14-official/target/logs/duckdb");

        System.out.println("[TEST] Checking if directory exists: " + logDir.getAbsolutePath());
        System.out.println("[TEST] Exists: " + logDir.exists());
        System.out.println("[TEST] Is Directory: " + logDir.isDirectory());

        if (logDir.exists()) {
            System.out.println("[TEST] Java can see the folder.");
        } else {
            System.err.println("[TEST] Java **cannot** see the folder!");
        }
    }
}

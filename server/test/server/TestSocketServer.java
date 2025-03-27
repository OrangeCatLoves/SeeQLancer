package server;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.fail;

import org.junit.jupiter.api.Test;

public class TestSocketServer {
    @Test
    public void testSocketServer() {
        SocketServer server = new SocketServer(8081);
        assertFalse(server.isRunning());
        Thread t = new Thread(() -> {
            try {
                server.start();
            } catch (Exception e) {
                fail(e);
            }
        });
        t.start();
        try {
            Thread.sleep(1000);
        } catch (InterruptedException e) {
            fail(e);
        }
        assertTrue(server.isRunning());
        server.stop();
        t.interrupt();
        assertFalse(server.isRunning());
    }
}

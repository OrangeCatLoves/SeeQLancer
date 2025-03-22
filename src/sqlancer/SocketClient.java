package sqlancer;

import org.json.JSONObject;
import java.io.*;
import java.net.*;

import sqlancer.common.model.Bug;
import sqlancer.common.model.TestUpdate;

public class SocketClient {
    private final PrintWriter out;
    private final Socket socket;
    private volatile boolean running = true;

    public SocketClient(String host, int port) throws IOException {
        socket = new Socket(host, port);
        out = new PrintWriter(socket.getOutputStream(), true);
        System.out.println("Connected to backend on " + host + ":" + port);
        Runtime.getRuntime().addShutdownHook(new Thread(this::close));
    }

    public void reportBug(Bug bug) {
        JSONObject message = new JSONObject();
        message.put("type", "bugReport");
        JSONObject data = new JSONObject();
        data.put("stackTrace", bug.getStackTrace());
        data.put("schema", bug.getSchema());
        message.put("data", data);
        send(message.toString());
    }

    public void reportTestUpdate(TestUpdate update) {
        JSONObject message = new JSONObject();
        message.put("type", "testUpdate");
        JSONObject data = new JSONObject();
        data.put("numSuccessfulActions", update.getNumSuccessfulActions());
        data.put("numUnsuccessfulActions", update.getNumFailedActions());
        data.put("isCompleted", update.getIsCompleted());
        message.put("data", data);
        send(message.toString());
    }

    private synchronized void send(String message) {
        if (running) {
            System.out.println("[Sent to Socket] " + message); 
            out.println(message);
        }
    }

    public void close() {
        running = false;
        try {
            socket.close();
            System.out.println("Socket closed");
        } catch (IOException e) {
            System.err.println("Error closing socket: " + e.getMessage());
        }
    }
}
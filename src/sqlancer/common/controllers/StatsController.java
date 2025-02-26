package sqlancer.common.controllers;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import sqlancer.Main;
import sqlancer.common.model.StatRecord;

@RestController
@RequestMapping("/api")
public class StatsController {

    @CrossOrigin(origins = "http://localhost:3000")
    @GetMapping("/stats")
    public List<StatRecord> getStats() {
        return Main.getRecords();
    }
}

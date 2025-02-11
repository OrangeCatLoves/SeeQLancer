package sqlancer;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;
import java.util.List;

@RestController
@RequestMapping("/api")
public class StatsController {

    @CrossOrigin(origins = "http://localhost:3000")
    @GetMapping("/stats")
    public List<StatRecord> getStats() {
        return Main.getRecords();
    }
}
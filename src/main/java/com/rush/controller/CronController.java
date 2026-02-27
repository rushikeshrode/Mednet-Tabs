package com.rush.controller;

import com.rush.service.DynamicCronService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/cron")
public class CronController {

    @Autowired
    private DynamicCronService service;

    @PostMapping("/set")
    public Map<String, Object> setCron(@RequestBody Map<String, String> req) {
        service.setCron(req.get("cron"));

        Map<String, Object> res = new HashMap<>();
        res.put("success", true);
        res.put("cron", service.getCron());
        return res;
    }

    @GetMapping("/current")
    public Map<String, Object> getCron() {

        Map<String, Object> res = new HashMap<>();
        res.put("cron", service.getCron());
        res.put("logs", service.getLogs()); // send logs

        return res;
    }

}

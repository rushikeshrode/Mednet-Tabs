package com.rush.controller;

import com.rush.dao.PrefixDao;
import com.rush.entity.Prefix;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
@RequestMapping("/prefix")
public class PrefixController {

    @Autowired
    private PrefixDao prefixDao;

    // GET ALL
    @GetMapping("/list")
    @ResponseBody
    public List<Prefix> getAll() {
        return prefixDao.retrievePrefixAll();
    }

    // CREATE
    @PostMapping("/add")
    @ResponseBody
    public Map<String, Object> add(@RequestBody Prefix prefix) {
        Map<String, Object> res = new HashMap<>();

        try {
            prefixDao.savePrefix(prefix);
            res.put("success", true);
        } catch (Exception e) {
            res.put("success", false);
            res.put("message", e.getMessage());
        }

        return res;
    }

    // DELETE
    @PostMapping("/delete")
    @ResponseBody
    public Map<String, Object> delete(@RequestParam("id") Long id) {

        Map<String, Object> res = new HashMap<>();

        try {
            prefixDao.deletePrefixById(id);
            res.put("success", true);
        } catch (Exception e) {
            res.put("success", false);
        }

        return res;
    }
}

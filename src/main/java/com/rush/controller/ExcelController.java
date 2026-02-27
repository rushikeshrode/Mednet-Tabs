package com.rush.controller;

import com.rush.service.ExcelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

@Controller
@RequestMapping("/excel")
public class ExcelController {

    @Autowired
    private ExcelService excelService;

    // DOWNLOAD (data or template)
    @GetMapping("/export")
    public void exportExcel(
            @RequestParam(value = "type", required = false) String type,
            HttpServletResponse response
    ) throws IOException {

        boolean isTemplate = "template".equalsIgnoreCase(type);
        excelService.exportExcel(response, isTemplate);
    }

    // UPLOAD
    @PostMapping("/upload")
    @ResponseBody
    public Map<String, Object> uploadExcel(@RequestParam("file") MultipartFile file) {

        Map<String, Object> res = new HashMap<>();

        try {
            String msg = excelService.uploadExcel(file.getInputStream());
            res.put("success", true);
            res.put("message", msg);
        } catch (Exception e) {
            res.put("success", false);
            res.put("message", "Upload failed: " + e.getMessage());
        }

        return res;
    }
}
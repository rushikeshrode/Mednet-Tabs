package com.rush.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.rush.dao.PrefixDao;
import com.rush.entity.Prefix;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import javax.servlet.http.HttpServletResponse;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.List;

@Controller
public class GeneratePdfController {

    @Autowired
    PrefixDao prefixDao;

    @GetMapping("/pdf")
    public void generatePdf(HttpServletResponse response) {

        try {
            // 1. Get data from DB
            List<Prefix> list = prefixDao.retrievePrefixAll();

            // 2. Convert to JSON
            ObjectMapper mapper = new ObjectMapper();
            String json = mapper.writeValueAsString(list);

            // 3. Call Node API (POST)
            URL url = new URL("http://localhost:3000/generate-pdf");
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();

            conn.setRequestMethod("POST");
            conn.setDoOutput(true);
            conn.setRequestProperty("Content-Type", "application/json");

            // 4. Send JSON
            OutputStream os = conn.getOutputStream();
            os.write(json.getBytes());
            os.flush();

            // 5. Return PDF to browser
            response.setContentType("application/pdf");
            response.setHeader("Content-Disposition", "attachment; filename=report.pdf");

            InputStream is = conn.getInputStream();
            OutputStream out = response.getOutputStream();

            byte[] buffer = new byte[1024];
            int bytesRead;

            while ((bytesRead = is.read(buffer)) != -1) {
                out.write(buffer, 0, bytesRead);
            }

            out.flush();
            out.close();
            is.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

}

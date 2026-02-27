package com.rush.service;

import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.InputStream;


@Component
public interface ExcelService {

    public void exportExcel(HttpServletResponse response, boolean isTemplate) throws IOException;

    String uploadExcel(InputStream inputStream) throws Exception;

}

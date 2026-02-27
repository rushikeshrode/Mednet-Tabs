package com.rush.service;

import com.rush.dao.PrefixDao;
import com.rush.entity.Prefix;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletResponse;
import javax.transaction.Transactional;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;

@Service
@Transactional
public class ExcelServiceImpl implements ExcelService {

    @Autowired
    private PrefixDao dao;

    @Override
    public void exportExcel(HttpServletResponse response, boolean isTemplate) throws IOException {

        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Prefix");

        Row header = sheet.createRow(0);
        header.createCell(0).setCellValue("Name");
        header.createCell(1).setCellValue("Gender");
        header.createCell(2).setCellValue("PrefixOf");

        if (!isTemplate) {
            List<Prefix> list = dao.retrievePrefixAll();
            int rowNum = 1;

            for (Prefix p : list) {
                Row row = sheet.createRow(rowNum++);
                row.createCell(0).setCellValue(p.getName());
                row.createCell(1).setCellValue(p.getGender());
                row.createCell(2).setCellValue(p.getPrefixOf());
            }
        }

        response.setContentType(
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        response.setHeader(
                "Content-Disposition",
                "attachment; filename=prefix.xlsx"
        );

        workbook.write(response.getOutputStream());
        workbook.close();
    }

    @Override
    public String uploadExcel(InputStream is) throws Exception {

        Workbook workbook = new XSSFWorkbook(is);
        Sheet sheet = workbook.getSheetAt(0);

        int count = 0;

        for (int i = 1; i <= sheet.getLastRowNum(); i++) {

            Row row = sheet.getRow(i);
            if (row == null) continue;

            String name = getCell(row.getCell(0));
            String gender = getCell(row.getCell(1));
            String prefixOf = getCell(row.getCell(2));

            if (name.isEmpty()) continue;

            Prefix p = new Prefix();
            p.setName(name);
            p.setGender(gender);
            p.setPrefixOf(prefixOf);

            dao.savePrefix(p);
            count++;
        }

        workbook.close();

        return count + " records uploaded";
    }

    private String getCell(Cell cell) {
        if (cell == null) return "";

        switch (cell.getCellType()) {
            case STRING:
                return cell.getStringCellValue();
            case NUMERIC:
                return String.valueOf((int) cell.getNumericCellValue());
            case BOOLEAN:
                return String.valueOf(cell.getBooleanCellValue());
            default:
                return "";
        }
    }
}
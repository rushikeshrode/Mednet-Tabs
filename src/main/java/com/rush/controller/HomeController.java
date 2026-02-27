package com.rush.controller;

import com.rush.dao.PrefixDao;
import com.rush.entity.Prefix;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@Controller
public class HomeController {

	@Autowired
	PrefixDao prefixDao;

	@GetMapping("/")
	public String getHome() {
		List<Prefix> retrievePrefixAll = prefixDao.retrievePrefixAll();
		System.out.println(retrievePrefixAll);
		return "index";
	}

	@GetMapping("/health-check")
	public String index_page() {
		return "health-status";
	}
	



}

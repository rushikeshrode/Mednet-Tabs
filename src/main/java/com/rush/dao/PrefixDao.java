package com.rush.dao;

import java.util.List;

import org.springframework.stereotype.Component;
import org.springframework.stereotype.Repository;

import com.rush.entity.Prefix;

@Component
public interface PrefixDao {
	
	List<Prefix> retrievePrefixAll();

	void savePrefix(Prefix prefix);

	void deletePrefixById(Long id);


}

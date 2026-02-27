package com.rush.dao;

import java.util.List;

import org.hibernate.Session;
import org.hibernate.Transaction;

import com.rush.dbConn.hibernateUtil;
import com.rush.entity.Prefix;
import org.springframework.stereotype.Repository;

@Repository
public class PrefixDaoImpl implements PrefixDao {

	public List<Prefix> retrievePrefixAll() {
		
		Session session = null;
		
		try {
			session = hibernateUtil.getSessionFactory().openSession();
		} 
		catch (Exception e) {
			System.out.println(">>>> Hibernate Connection Failed .... !");
		}
		
		
		String query = "SELECT * FROM prefix";
		List<Prefix> list = session.createNativeQuery(query, Prefix.class).getResultList();
		
		session.close();
		return list;
		
		
	}


	public void savePrefix(Prefix prefix) {

		Session session = hibernateUtil.getSessionFactory().openSession();
		Transaction tx = session.beginTransaction();

		session.save(prefix);

		tx.commit();
		session.close();

	}

	public void deletePrefixById(Long id) {

		Session session = hibernateUtil.getSessionFactory().openSession();
		Transaction tx = session.beginTransaction();

		Prefix p = session.get(Prefix.class, id);
		if (p != null) {
			session.delete(p);
		}

		tx.commit();
		session.close();

	}



}

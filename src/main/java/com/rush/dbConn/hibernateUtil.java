package com.rush.dbConn;

import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

public class hibernateUtil {
	
	private static SessionFactory factory;

    static {
        try {
            factory = new Configuration().configure().buildSessionFactory();
        } catch (Exception e) {
        	System.out.println(">>>> Database Connection Failed.... !!!");
            e.getMessage();
        }
    }

    public static SessionFactory getSessionFactory() {
        return factory;
    }

}

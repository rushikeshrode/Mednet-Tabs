package com.rush.entity;

import javax.persistence.*;

import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "Prefix")
@Data
@NoArgsConstructor
public class Prefix {
	
	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;

	    private String name;
	    private String gender;
	    private String prefixOf;
	    

}

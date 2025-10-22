package com.projet.stage;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication

public class StageApplication {

	private static final Logger logger = LoggerFactory.getLogger(StageApplication.class);

	public static void main(String[] args) {
		SpringApplication.run(StageApplication.class, args);

		logger.info("Application STARTED");
	}

}

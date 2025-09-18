package com.example.library;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.core.env.Environment;

/**
 * Main application class for the Library Management System.
 * This is a simplified version without security for demonstration purposes.
 */
@SpringBootApplication
@ComponentScan("com.example.library")
@EntityScan("com.example.library.entity")
public class LibraryApplication {

    public static void main(String[] args) {
        Environment env = SpringApplication.run(LibraryApplication.class, args).getEnvironment();
        String port = env.getProperty("server.port");
        String contextPath = env.getProperty("server.servlet.context-path", "");
        
        System.out.println("\n======================================================");
        System.out.println("Library Application is running!");
        System.out.println("Local: \t\thttp://localhost:" + port + contextPath);
        System.out.println("======================================================\n");
    }
}

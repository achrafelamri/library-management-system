package com.example.library.config;

import org.modelmapper.ModelMapper;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Application configuration class for global configurations.
 */
@Configuration
public class AppConfig {
    
    /**
     * Configures ModelMapper for the application.
     * This allows for easy mapping between DTOs and entities.
     *
     * @return ModelMapper instance
     */
    @Bean
    public ModelMapper modelMapper() {
        return new ModelMapper();
    }
}

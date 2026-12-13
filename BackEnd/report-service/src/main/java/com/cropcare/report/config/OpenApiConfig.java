package com.cropcare.report.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI reportServiceOpenAPI() {

        return new OpenAPI()
                .info(
                        new Info()
                                .title("CropCare AI - Report Service API")
                                .description(
                                        "API for managing CropCare AI reports "
                                        + "used by Farmer, Officer and Admin modules."
                                )
                                .version("1.0.0")
                                .contact(
                                        new Contact()
                                                .name("CropCare AI")
                                )
                );
    }
}
package com.cropcare.scheme.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI schemeServiceOpenAPI() {

        return new OpenAPI()
                .info(
                        new Info()
                                .title(
                                        "CropCare AI Government Scheme Service API"
                                )
                                .version("1.0")
                                .description(
                                        "APIs for Government Schemes, " +
                                        "scheme management and farmer bookmarks."
                                )
                );
    }
}
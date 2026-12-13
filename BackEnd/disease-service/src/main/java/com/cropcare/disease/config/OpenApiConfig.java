package com.cropcare.disease.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI diseaseServiceOpenAPI() {

        Server gatewayServer = new Server();

        gatewayServer.setUrl("http://localhost:9090");
        gatewayServer.setDescription("API Gateway");

        return new OpenAPI()
                .info(
                        new Info()
                                .title("CropCare AI Disease Service API")
                                .version("1.0")
                                .description(
                                        "Disease detection, disease information, " +
                                        "disease reports and disease alerts service"
                                )
                )
                .addServersItem(gatewayServer);
    }
}
package com.devoirweb.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI devoirWebOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("DevoirWeb API")
                        .description("API REST pour la gestion de datasets, modèles ML et expérimentations")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Master Intelligence Artificielle")
                                .email("contact@devoirweb.local"))
                        .license(new License()
                                .name("Académique")
                                .url("https://example.com")));
    }
}

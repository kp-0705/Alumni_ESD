package com.academic.erp.alumniregistration.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

        @Bean
        public OpenAPI customOpenAPI() {
                return new OpenAPI()
                                .info(new Info()
                                                .title("Alumni Registration API")
                                                .version("1.0.0")
                                                .description(
                                                                "API documentation for Alumni Registration System - Manage alumni search, registration, organizations, and Google OAuth2 authentication")
                                                .contact(new Contact()
                                                                .name("Academic ERP Project")
                                                                .email("support@academic-erp.com"))
                                                .license(new License()
                                                                .name("Apache 2.0")
                                                                .url("https://www.apache.org/licenses/LICENSE-2.0.html")));
        }
}
// http://localhost:8080/swagger-ui/index.html
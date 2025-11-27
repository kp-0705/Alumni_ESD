package com.academic.erp.alumniregistration.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

/**
 * OAuth2 Configuration Properties
 * Loads Google OAuth2 settings from application.properties
 */
@Configuration
@ConfigurationProperties(prefix = "google.oauth2")
@Getter
@Setter
public class OAuth2Properties {
    private String clientId;
    private String clientSecret;
    private String redirectUri;
    private String authorizationUri;
    private String tokenUri;
    private String tokeninfoUri;
    private String scopes;

    public String[] getScopesArray() {
        return scopes != null ? scopes.split(",") : new String[0];
    }
}

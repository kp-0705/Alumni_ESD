package com.academic.erp.alumniregistration.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

/**
 * Google Token Info DTO
 * Represents the response from Google's tokeninfo endpoint for validation
 */
@Data
public class GoogleTokenInfo {
    private String email;

    @JsonProperty("email_verified")
    private Boolean emailVerified;

    @JsonProperty("exp")
    private Long expiresAt;

    @JsonProperty("iat")
    private Long issuedAt;

    @JsonProperty("aud")
    private String audience;

    @JsonProperty("iss")
    private String issuer;

    private String sub;

    @JsonProperty("azp")
    private String authorizedParty;
}

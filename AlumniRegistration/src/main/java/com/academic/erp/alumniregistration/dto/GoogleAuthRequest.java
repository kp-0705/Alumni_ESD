package com.academic.erp.alumniregistration.dto;

import jakarta.validation.constraints.NotBlank;

public record GoogleAuthRequest(
        @NotBlank(message = "Google ID token is required")
        String token
) {}




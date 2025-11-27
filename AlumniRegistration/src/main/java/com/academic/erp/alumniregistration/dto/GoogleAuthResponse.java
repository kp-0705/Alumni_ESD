package com.academic.erp.alumniregistration.dto;

public record GoogleAuthResponse(
        String email,
        String firstName,
        String lastName,
        String pictureUrl
) {}




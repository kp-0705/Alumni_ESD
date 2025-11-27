package com.academic.erp.alumniregistration.dto;

public record SearchRequest(
                String firstName,
                String lastName,
                int passingYear) {
}

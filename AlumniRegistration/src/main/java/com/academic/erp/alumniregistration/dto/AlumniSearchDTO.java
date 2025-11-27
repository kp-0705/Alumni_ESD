package com.academic.erp.alumniregistration.dto;

public record AlumniSearchDTO(
        Long id,
        String firstName,
        String lastName,
        String email,
        String contactNo,
        String address,
        int joiningYear,
        int passingYear) {
}

package com.academic.erp.alumniregistration.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record EducationRequest(
        @NotBlank(message = "Degree is mandatory") @Size(max = 100, message = "Degree must not exceed 100 characters") String degree,

        @Positive(message = "Passing year must be a positive number") int passingYear,

        @Positive(message = "Joining year must be a positive number") int joiningYear,

        @NotBlank(message = "College name is mandatory") @Size(max = 200, message = "College name must not exceed 200 characters") String collegeName,

        @NotBlank(message = "Address is mandatory") @Size(max = 500, message = "Address must not exceed 500 characters") String address) {
}

package com.academic.erp.alumniregistration.dto;

import jakarta.validation.constraints.*;

public record RegistrationRequest(
        @NotBlank(message = "First name is mandatory") @Size(max = 50, message = "First name must not exceed 50 characters") String firstName,

        @NotBlank(message = "Last name is mandatory") @Size(max = 50, message = "Last name must not exceed 50 characters") String lastName,

        @NotBlank(message = "Email is mandatory") @Email(message = "Email should be valid") String email,

        @NotBlank(message = "Password is mandatory") @Size(min = 8, max = 20, message = "Password must be between 8 and 20 characters") String password,

        @NotBlank(message = "Contact number is mandatory") @Pattern(regexp = "\\d{10}", message = "Contact number must be 10 digits") String contactNo,

        @NotBlank(message = "Address is mandatory") @Size(max = 500, message = "Address must not exceed 500 characters") String address,

        @Positive(message = "Joining year must be positive") int joiningYear,

        @Positive(message = "Passing year must be positive") int passingYear,

        java.util.List<EducationRequest> education,

        java.util.List<OrganizationRequest> organizations) {
}

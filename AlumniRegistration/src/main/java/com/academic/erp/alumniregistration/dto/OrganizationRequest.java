package com.academic.erp.alumniregistration.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record OrganizationRequest(
                @NotBlank(message = "Organization is mandatory") @Size(max = 200, message = "Organization must not exceed 200 characters") String name,

                @NotBlank(message = "Position is mandatory") @Size(max = 100, message = "Position must not exceed 100 characters") String position,

                String joiningDate,

                String leavingDate) {
}

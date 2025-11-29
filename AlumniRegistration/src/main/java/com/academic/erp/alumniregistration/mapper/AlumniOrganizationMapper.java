package com.academic.erp.alumniregistration.mapper;

import com.academic.erp.alumniregistration.dto.OrganizationRequest;
import com.academic.erp.alumniregistration.entity.Alumni;
import com.academic.erp.alumniregistration.entity.AlumniOrganization;
import org.springframework.stereotype.Component;

/**
 * Mapper class for converting between AlumniOrganization entity and DTOs
 */
@Component
public class AlumniOrganizationMapper {

    /*
     * Convert OrganizationRequest DTO to AlumniOrganization entity
     */
    public AlumniOrganization toEntity(OrganizationRequest request, Alumni alumni) {
        if (request == null) {
            return null;
        }

        return AlumniOrganization.builder()
                .alumni(alumni)
                .organizationName(request.name())
                .position(request.position())
                .joiningDate(request.joiningDate())
                .leavingDate(request.leavingDate())
                .build();
    }

    /*
     * Convert OrganizationRequest DTO to AlumniOrganization entity (without Alumni
     * reference)
     */
    public AlumniOrganization toEntity(OrganizationRequest request) {
        return toEntity(request, null);
    }

    /*
     * Convert a list of OrganizationRequest DTOs to AlumniOrganization entities
     */
    public java.util.List<AlumniOrganization> toEntityList(
            java.util.List<OrganizationRequest> organizationRequests, Alumni alumni) {
        if (organizationRequests == null) {
            return new java.util.ArrayList<>();
        }

        return organizationRequests.stream()
                .map(request -> toEntity(request, alumni))
                .collect(java.util.stream.Collectors.toList());
    }
}

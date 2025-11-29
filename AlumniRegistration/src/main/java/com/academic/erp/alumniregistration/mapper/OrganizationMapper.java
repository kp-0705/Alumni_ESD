package com.academic.erp.alumniregistration.mapper;

import com.academic.erp.alumniregistration.dto.OrganizationRequest;
import com.academic.erp.alumniregistration.entity.Organization;
import org.springframework.stereotype.Component;

/**
 * Mapper class for converting between Organization entity and DTOs
 */
@Component
public class OrganizationMapper {

    /**
     * Convert Organization entity to OrganizationRequest DTO
     */
    public OrganizationRequest toDTO(Organization organization) {
        if (organization == null) {
            return null;
        }

        return new OrganizationRequest(
                organization.getName(),
                null, // position not in Organization entity
                null, // joiningDate not in Organization entity
                null // leavingDate not in Organization entity
        );
    }

    /**
     * Convert OrganizationRequest DTO to Organization entity
     */
    public Organization toEntity(OrganizationRequest request) {
        if (request == null) {
            return null;
        }

        return Organization.builder()
                .name(request.name())
                .address(null) // Not provided in OrganizationRequest
                .build();
    }

    /**
     * Convert a list of Organization entities to OrganizationRequest DTOs
     */
    public java.util.List<OrganizationRequest> toDTOList(java.util.List<Organization> organizations) {
        if (organizations == null) {
            return new java.util.ArrayList<>();
        }

        return organizations.stream()
                .map(this::toDTO)
                .collect(java.util.stream.Collectors.toList());
    }
}

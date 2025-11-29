package com.academic.erp.alumniregistration.mapper;

import com.academic.erp.alumniregistration.dto.EducationRequest;
import com.academic.erp.alumniregistration.entity.Alumni;
import com.academic.erp.alumniregistration.entity.AlumniEducation;
import org.springframework.stereotype.Component;

/*
  Mapper class for converting between AlumniEducation entity and DTOs
 */
@Component
public class AlumniEducationMapper {

    /*
     * Convert EducationRequest DTO to AlumniEducation entity
     */
    public AlumniEducation toEntity(EducationRequest request, Alumni alumni) {
        if (request == null) {
            return null;
        }

        return AlumniEducation.builder()
                .alumni(alumni)
                .degree(request.degree())
                .passingYear(request.passingYear())
                .joiningYear(request.joiningYear())
                .collegeName(request.collegeName())
                .address(request.address())
                .build();
    }

    /*
     * Convert EducationRequest DTO to AlumniEducation entity (without Alumni
     * reference)
     */
    public AlumniEducation toEntity(EducationRequest request) {
        return toEntity(request, null);
    }

    /*
     * Convert a list of EducationRequest DTOs to AlumniEducation entities
     */
    public java.util.List<AlumniEducation> toEntityList(
            java.util.List<EducationRequest> educationRequests, Alumni alumni) {
        if (educationRequests == null) {
            return new java.util.ArrayList<>();
        }

        return educationRequests.stream()
                .map(request -> toEntity(request, alumni))
                .collect(java.util.stream.Collectors.toList());
    }
}

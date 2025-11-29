package com.academic.erp.alumniregistration.mapper;

import com.academic.erp.alumniregistration.dto.AlumniSearchDTO;
import com.academic.erp.alumniregistration.dto.RegistrationRequest;
import com.academic.erp.alumniregistration.entity.Alumni;
import org.springframework.stereotype.Component;

/*
  Mapper class for converting between Alumni entity and DTOs
*/
@Component
public class AlumniMapper {

    /*
     * Convert RegistrationRequest DTO to Alumni entity
     */
    public Alumni toEntity(RegistrationRequest request) {
        if (request == null) {
            return null;
        }

        return Alumni.builder()
                .firstName(request.firstName())
                .lastName(request.lastName())
                .email(request.email())
                .password(request.password()) // Note: Will be encoded in service layer
                .contactNo(request.contactNo())
                .address(request.address())
                .joiningYear(request.joiningYear())
                .passingYear(request.passingYear())
                .build();
    }

    /*
     * Convert Alumni entity to AlumniSearchDTO
     */
    public AlumniSearchDTO toSearchDTO(Alumni alumni) {
        if (alumni == null) {
            return null;
        }

        return new AlumniSearchDTO(
                alumni.getId(),
                alumni.getFirstName(),
                alumni.getLastName(),
                alumni.getEmail(),
                alumni.getContactNo(),
                alumni.getAddress(),
                alumni.getJoiningYear(),
                alumni.getPassingYear());
    }

    /*
     * Convert a list of Alumni entities to AlumniSearchDTO list
     */
    public java.util.List<AlumniSearchDTO> toSearchDTOList(java.util.List<Alumni> alumniList) {
        if (alumniList == null) {
            return new java.util.ArrayList<>();
        }

        return alumniList.stream()
                .map(this::toSearchDTO)
                .collect(java.util.stream.Collectors.toList());
    }
}

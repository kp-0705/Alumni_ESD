package com.academic.erp.alumniregistration.service;

import com.academic.erp.alumniregistration.dto.RegistrationRequest;
import com.academic.erp.alumniregistration.dto.SearchRequest;
import com.academic.erp.alumniregistration.entity.Alumni;
import com.academic.erp.alumniregistration.entity.AlumniEducation;
import com.academic.erp.alumniregistration.entity.AlumniOrganization;
import com.academic.erp.alumniregistration.exception.InvalidRequestException;
import com.academic.erp.alumniregistration.exception.ResourceNotFoundException;
import com.academic.erp.alumniregistration.mapper.AlumniEducationMapper;
import com.academic.erp.alumniregistration.mapper.AlumniMapper;
import com.academic.erp.alumniregistration.mapper.AlumniOrganizationMapper;
import com.academic.erp.alumniregistration.repo.AlumniEducationRepository;
import com.academic.erp.alumniregistration.repo.AlumniOrganizationRepository;
import com.academic.erp.alumniregistration.repo.AlumniRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Year;

@Service
@RequiredArgsConstructor
public class AlumniService {

    private final AlumniRepository alumniRepository;
    private final AlumniEducationRepository alumniEducationRepository;
    private final AlumniOrganizationRepository alumniOrganizationRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    // Mappers
    private final AlumniMapper alumniMapper;
    private final AlumniEducationMapper alumniEducationMapper;
    private final AlumniOrganizationMapper alumniOrganizationMapper;

    public String registerAlumni(RegistrationRequest registrationRequest) {
        int currentYear = Year.now().getValue();

        // Use AlumniMapper to convert DTO to Entity
        Alumni alumni = alumniMapper.toEntity(registrationRequest);
        // Encode password (not done in mapper to keep mapper stateless)
        alumni.setPassword(passwordEncoder.encode(registrationRequest.password()));
        alumniRepository.save(alumni);

        // Use AlumniEducationMapper to convert education DTOs to entities
        if (registrationRequest.education() != null) {
            for (var eduReq : registrationRequest.education()) {
                if (eduReq.passingYear() > currentYear) {
                    throw new InvalidRequestException("Passing year cannot be greater than the current year.");
                }
                AlumniEducation ae = alumniEducationMapper.toEntity(eduReq, alumni);
                alumniEducationRepository.save(ae);
            }
        }

        // Use AlumniOrganizationMapper to convert organization DTOs to entities
        if (registrationRequest.organizations() != null) {
            for (var orgReq : registrationRequest.organizations()) {
                AlumniOrganization ao = alumniOrganizationMapper.toEntity(orgReq, alumni);
                alumniOrganizationRepository.save(ao);
            }
        }

        return "Registration Successful";
    }

    public java.util.List<com.academic.erp.alumniregistration.dto.AlumniSearchDTO> searchAlumni(
            SearchRequest searchRequest) {
        System.out.println("=== SEARCH DEBUG ===");
        System.out.println("First Name: '" + searchRequest.firstName() + "'");
        System.out.println("Last Name: '" + searchRequest.lastName() + "'");
        System.out.println("Passing Year: " + searchRequest.passingYear());

        java.util.List<Alumni> alumniList = alumniRepository.findByFirstNameAndLastNameAndPassingYear(
                searchRequest.firstName(),
                searchRequest.lastName(),
                searchRequest.passingYear());

        System.out.println("Query returned: " + alumniList.size() + " results");

        if (alumniList.isEmpty()) {
            System.out.println("No alumni found - throwing exception");
            throw new ResourceNotFoundException("Alumni not found with the provided details.");
        }
        System.out.println("Alumni found! Converting to DTO and returning");

        // Use AlumniMapper to convert entities to DTOs (avoids JSON circular reference)
        return alumniMapper.toSearchDTOList(alumniList);
    }

}

package com.academic.erp.alumniregistration.service;

import com.academic.erp.alumniregistration.dto.LoginRequest;
import com.academic.erp.alumniregistration.dto.RegistrationRequest;
import com.academic.erp.alumniregistration.dto.SearchRequest;
import com.academic.erp.alumniregistration.entity.Alumni;
import com.academic.erp.alumniregistration.entity.AlumniEducation;
import com.academic.erp.alumniregistration.entity.AlumniOrganization;
import com.academic.erp.alumniregistration.exception.InvalidRequestException;
import com.academic.erp.alumniregistration.exception.ResourceNotFoundException;
import com.academic.erp.alumniregistration.helper.JwtUtil;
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
    private final JwtUtil jwtUtil;

    public String registerAlumni(RegistrationRequest registrationRequest) {
        int currentYear = Year.now().getValue();

        Alumni alumni = new Alumni();
        alumni.setFirstName(registrationRequest.firstName());
        alumni.setLastName(registrationRequest.lastName());
        alumni.setEmail(registrationRequest.email());
        alumni.setPassword(passwordEncoder.encode(registrationRequest.password()));
        alumni.setContactNo(registrationRequest.contactNo());
        alumni.setAddress(registrationRequest.address());
        alumni.setJoiningYear(registrationRequest.joiningYear());
        alumni.setPassingYear(registrationRequest.passingYear());
        alumniRepository.save(alumni);

        if (registrationRequest.education() != null) {
            for (var eduReq : registrationRequest.education()) {
                if (eduReq.passingYear() > currentYear) {
                    throw new InvalidRequestException("Passing year cannot be greater than the current year.");
                }
                AlumniEducation ae = new AlumniEducation();
                ae.setAlumni(alumni);
                ae.setDegree(eduReq.degree());
                ae.setPassingYear(eduReq.passingYear());
                ae.setJoiningYear(eduReq.joiningYear());
                ae.setCollegeName(eduReq.collegeName());
                ae.setAddress(eduReq.address());
                alumniEducationRepository.save(ae);
            }
        }

        if (registrationRequest.organizations() != null) {
            for (var orgReq : registrationRequest.organizations()) {
                AlumniOrganization ao = new AlumniOrganization();
                ao.setAlumni(alumni);
                ao.setOrganizationName(orgReq.name());
                ao.setPosition(orgReq.position());
                ao.setJoiningDate(orgReq.joiningDate());
                ao.setLeavingDate(orgReq.leavingDate());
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

        // Convert to DTO to avoid JSON circular reference
        return alumniList.stream()
                .map(alumni -> new com.academic.erp.alumniregistration.dto.AlumniSearchDTO(
                        alumni.getId(),
                        alumni.getFirstName(),
                        alumni.getLastName(),
                        alumni.getEmail(),
                        alumni.getContactNo(),
                        alumni.getAddress(),
                        alumni.getJoiningYear(),
                        alumni.getPassingYear()))
                .collect(java.util.stream.Collectors.toList());
    }

    public String loginAlumni(LoginRequest loginRequest) {
        Alumni alumni = alumniRepository.findByEmail(loginRequest.email());

        if (alumni == null)
            return null;
        else if (!passwordEncoder.matches(loginRequest.password(), alumni.getPassword())) {
            return null;
        }

        int currentYear = Year.now().getValue();
        alumniEducationRepository.findFirstByAlumniIdOrderByPassingYearDesc(alumni.getId())
                .ifPresent(education -> {
                    if (education.getPassingYear() > currentYear) {
                        throw new InvalidRequestException("Alumni records with future passing year cannot log in.");
                    }
                });

        return jwtUtil.generateToken(loginRequest.email());
    }
}

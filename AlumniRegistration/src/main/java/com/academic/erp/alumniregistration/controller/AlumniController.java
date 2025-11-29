package com.academic.erp.alumniregistration.controller;

import com.academic.erp.alumniregistration.dto.GoogleAuthRequest;
import com.academic.erp.alumniregistration.dto.GoogleAuthResponse;
import com.academic.erp.alumniregistration.dto.RegistrationRequest;
import com.academic.erp.alumniregistration.dto.SearchRequest;
import com.academic.erp.alumniregistration.dto.SearchResponse;
import com.academic.erp.alumniregistration.service.AlumniService;
import com.academic.erp.alumniregistration.service.GoogleAuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequiredArgsConstructor
@Slf4j
@RestController
@RequestMapping("/api/alumni/")
@Tag(name = "Alumni Management", description = "API endpoints for alumni search, registration, and Google authentication")

public class AlumniController {
    private final AlumniService alumniService;
    private final GoogleAuthService googleAuthService;

    @Operation(summary = "Register a new alumni", description = "Creates a new alumni record with educational qualifications and work experiences")
    @PostMapping("register")
    public ResponseEntity<String> registerAlumni(@RequestBody @Valid RegistrationRequest registrationRequest) {
        return ResponseEntity.ok(alumniService.registerAlumni(registrationRequest));
    }

    @Operation(summary = "Search for alumni", description = "Searches for alumni by first name, last name, and passing year")
    @PostMapping("search")
    public ResponseEntity<SearchResponse> searchAlumni(@RequestBody SearchRequest searchRequest) {
        System.out.println("=== CONTROLLER: Search request received ===");
        java.util.List<com.academic.erp.alumniregistration.dto.AlumniSearchDTO> alumniList = alumniService
                .searchAlumni(searchRequest);
        SearchResponse response = new SearchResponse(alumniList);
        System.out.println("=== CONTROLLER: Returning response with " + response.alumni().size() + " alumni ===");
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "Verify Google ID token", description = "Verifies a Google ID token and returns user information")
    @PostMapping("google/verify")
    public ResponseEntity<GoogleAuthResponse> verifyGoogleToken(@RequestBody @Valid GoogleAuthRequest request) {
        log.info("Received Google verification request");
        return ResponseEntity.ok(googleAuthService.verifyToken(request.token()));
    }
}

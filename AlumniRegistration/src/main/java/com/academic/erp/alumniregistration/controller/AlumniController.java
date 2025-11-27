package com.academic.erp.alumniregistration.controller;

import com.academic.erp.alumniregistration.dto.GoogleAuthRequest;
import com.academic.erp.alumniregistration.dto.GoogleAuthResponse;
import com.academic.erp.alumniregistration.dto.LoginRequest;
import com.academic.erp.alumniregistration.dto.RegistrationRequest;
import com.academic.erp.alumniregistration.dto.SearchRequest;
import com.academic.erp.alumniregistration.dto.SearchResponse;
import com.academic.erp.alumniregistration.entity.Alumni;
import com.academic.erp.alumniregistration.service.AlumniService;
import com.academic.erp.alumniregistration.service.GoogleAuthService;
import com.academic.erp.alumniregistration.exception.InvalidCredentialsException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@Slf4j
@RestController
@RequestMapping("/api/alumni/")

public class AlumniController {
    private final AlumniService alumniService;
    private final GoogleAuthService googleAuthService;

    @GetMapping("login")
    public ResponseEntity<String> loginInfo() {
        return ResponseEntity.ok(
                "This endpoint only supports POST. Use POST with JSON: {\"email\":\"...\", \"password\":\"...\"}");
    }

    @PostMapping("login")
    public ResponseEntity<String> loginAlumni(@RequestBody @Valid LoginRequest loginRequest) {
        String token = alumniService.loginAlumni(loginRequest);
        if (token != null) {
            return ResponseEntity.ok(token);
        }
        throw new InvalidCredentialsException("Invalid credentials provided.");
    }

    @PostMapping("register")
    public ResponseEntity<String> registerAlumni(@RequestBody @Valid RegistrationRequest registrationRequest) {
        return ResponseEntity.ok(alumniService.registerAlumni(registrationRequest));
    }

    @PostMapping("search")
    public ResponseEntity<SearchResponse> searchAlumni(@RequestBody SearchRequest searchRequest) {
        System.out.println("=== CONTROLLER: Search request received ===");
        java.util.List<com.academic.erp.alumniregistration.dto.AlumniSearchDTO> alumniList = alumniService
                .searchAlumni(searchRequest);
        SearchResponse response = new SearchResponse(alumniList);
        System.out.println("=== CONTROLLER: Returning response with " + response.alumni().size() + " alumni ===");
        return ResponseEntity.ok(response);
    }

    @PostMapping("google/verify")
    public ResponseEntity<GoogleAuthResponse> verifyGoogleToken(@RequestBody @Valid GoogleAuthRequest request) {
        log.info("Received Google verification request");
        return ResponseEntity.ok(googleAuthService.verifyToken(request.token()));
    }
}

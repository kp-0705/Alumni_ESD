package com.academic.erp.alumniregistration.controller;

import com.academic.erp.alumniregistration.entity.Organization;
import com.academic.erp.alumniregistration.repo.OrganizationRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/organizations")
@Tag(name = "Organizations", description = "API endpoints for managing organizations")
public class OrganizationController {

    private final OrganizationRepository organizationRepository;

    @Operation(summary = "Get all organizations", description = "Retrieves a list of all available organizations")
    @GetMapping
    public ResponseEntity<List<Organization>> getAllOrganizations() {
        return ResponseEntity.ok(organizationRepository.findAll());
    }
}

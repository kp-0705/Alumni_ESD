package com.academic.erp.alumniregistration.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.CascadeType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
public class Alumni {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String password;
    private String contactNo;
    private String address;
    private int joiningYear;
    private int passingYear;

    @OneToMany(mappedBy = "alumni", cascade = CascadeType.ALL)
    @com.fasterxml.jackson.annotation.JsonManagedReference("alumni-education")
    private java.util.List<AlumniEducation> education;

    @OneToMany(mappedBy = "alumni", cascade = CascadeType.ALL)
    @com.fasterxml.jackson.annotation.JsonManagedReference("alumni-organizations")
    private java.util.List<AlumniOrganization> organizations;
}

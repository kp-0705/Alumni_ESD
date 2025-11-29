package com.academic.erp.alumniregistration.repo;

import com.academic.erp.alumniregistration.entity.Alumni;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface AlumniRepository extends JpaRepository<Alumni, Long> {

        @Query("SELECT a FROM Alumni a WHERE " +
                        "LOWER(a.firstName) = LOWER(:firstName) AND " +
                        "LOWER(a.lastName) = LOWER(:lastName) AND " +
                        "a.passingYear = :passingYear")
        List<Alumni> findByFirstNameAndLastNameAndPassingYear(@Param("firstName") String firstName,
                        @Param("lastName") String lastName,
                        @Param("passingYear") int passingYear);

        Alumni findByEmail(String email);
}

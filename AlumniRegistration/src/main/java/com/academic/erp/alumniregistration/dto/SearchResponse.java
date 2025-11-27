package com.academic.erp.alumniregistration.dto;

import java.util.List;

public record SearchResponse(
                List<AlumniSearchDTO> alumni) {
}

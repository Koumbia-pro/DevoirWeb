package com.devoirweb.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DatasetResponse {
    private Long id;
    private String nom;
    private String description;
    private String source;
    private Integer nombreObservations;
    private String format;
    private LocalDateTime dateAjout;
    private Integer nombreExperimentations;
}

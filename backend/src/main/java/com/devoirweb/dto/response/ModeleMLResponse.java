package com.devoirweb.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ModeleMLResponse {
    private Long id;
    private String nom;
    private String type;
    private String algorithme;
    private String version;
    private LocalDateTime dateCreation;
    private Integer nombreExperimentations;
}

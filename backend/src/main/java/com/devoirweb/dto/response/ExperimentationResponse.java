package com.devoirweb.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExperimentationResponse {
    private Long id;
    private Long datasetId;
    private String datasetNom;
    private Long modeleId;
    private String modeleNom;
    private Double accuracy;
    private Double f1Score;
    private Long dureeEntrainement;
    private LocalDateTime dateExecution;
}

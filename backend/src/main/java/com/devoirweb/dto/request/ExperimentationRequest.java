package com.devoirweb.dto.request;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ExperimentationRequest {

    @NotNull(message = "L'identifiant du dataset est obligatoire")
    private Long datasetId;

    @NotNull(message = "L'identifiant du modèle est obligatoire")
    private Long modeleId;

    @NotNull(message = "L'accuracy est obligatoire")
    @DecimalMin(value = "0.0", message = "L'accuracy doit être ≥ 0")
    @DecimalMax(value = "1.0", message = "L'accuracy doit être ≤ 1")
    private Double accuracy;

    @NotNull(message = "Le F1-Score est obligatoire")
    @DecimalMin(value = "0.0", message = "Le F1-Score doit être ≥ 0")
    @DecimalMax(value = "1.0", message = "Le F1-Score doit être ≤ 1")
    private Double f1Score;

    @Min(value = 0, message = "La durée d'entraînement doit être positive")
    private Long dureeEntrainement;
}

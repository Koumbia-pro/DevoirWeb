package com.devoirweb.dto.request;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DatasetRequest {

    @NotBlank(message = "Le nom est obligatoire")
    @Size(max = 150, message = "Le nom ne doit pas dépasser 150 caractères")
    private String nom;

    @Size(max = 1000, message = "La description ne doit pas dépasser 1000 caractères")
    private String description;

    @Size(max = 255, message = "La source ne doit pas dépasser 255 caractères")
    private String source;

    @Min(value = 0, message = "Le nombre d'observations doit être positif")
    private Integer nombreObservations;

    @NotBlank(message = "Le format est obligatoire")
    @Size(max = 50, message = "Le format ne doit pas dépasser 50 caractères")
    private String format;
}

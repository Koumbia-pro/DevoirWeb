package com.devoirweb.dto.request;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ModeleMLRequest {

    @NotBlank(message = "Le nom est obligatoire")
    @Size(max = 150, message = "Le nom ne doit pas dépasser 150 caractères")
    private String nom;

    @NotBlank(message = "Le type est obligatoire")
    @Pattern(regexp = "classification|regression|clustering|autre",
             message = "Le type doit être : classification, regression, clustering ou autre")
    private String type;

    @NotBlank(message = "L'algorithme est obligatoire")
    @Size(max = 100, message = "L'algorithme ne doit pas dépasser 100 caractères")
    private String algorithme;

    @Size(max = 50, message = "La version ne doit pas dépasser 50 caractères")
    private String version;
}

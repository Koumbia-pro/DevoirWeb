package com.devoirweb.controller;

import com.devoirweb.dto.request.ExperimentationRequest;
import com.devoirweb.dto.response.ExperimentationResponse;
import com.devoirweb.service.ExperimentationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/experimentations")
@RequiredArgsConstructor
@Tag(name = "Expérimentations", description = "Gestion des expérimentations (dataset + modèle + métriques)")
public class ExperimentationController {

    private final ExperimentationService experimentationService;

    @GetMapping
    @Operation(summary = "Lister toutes les expérimentations")
    public ResponseEntity<List<ExperimentationResponse>> getAll() {
        return ResponseEntity.ok(experimentationService.findAll());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Récupérer une expérimentation par son id")
    public ResponseEntity<ExperimentationResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(experimentationService.findById(id));
    }

    @PostMapping
    @Operation(summary = "Créer une nouvelle expérimentation")
    public ResponseEntity<ExperimentationResponse> create(@Valid @RequestBody ExperimentationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(experimentationService.create(request));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Modifier une expérimentation existante")
    public ResponseEntity<ExperimentationResponse> update(@PathVariable Long id,
                                                          @Valid @RequestBody ExperimentationRequest request) {
        return ResponseEntity.ok(experimentationService.update(id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Supprimer une expérimentation")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        experimentationService.delete(id);
        return ResponseEntity.noContent().build();
    }
}

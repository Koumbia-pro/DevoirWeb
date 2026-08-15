package com.devoirweb.controller;

import com.devoirweb.dto.request.DatasetRequest;
import com.devoirweb.dto.response.DatasetResponse;
import com.devoirweb.service.DatasetService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/datasets")
@RequiredArgsConstructor
@Tag(name = "Datasets", description = "Gestion des jeux de données")
public class DatasetController {

    private final DatasetService datasetService;

    @GetMapping
    @Operation(summary = "Lister tous les datasets")
    public ResponseEntity<List<DatasetResponse>> getAll() {
        return ResponseEntity.ok(datasetService.findAll());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Récupérer un dataset par son id")
    public ResponseEntity<DatasetResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(datasetService.findById(id));
    }

    @PostMapping
    @Operation(summary = "Créer un nouveau dataset")
    public ResponseEntity<DatasetResponse> create(@Valid @RequestBody DatasetRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(datasetService.create(request));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Modifier un dataset existant")
    public ResponseEntity<DatasetResponse> update(@PathVariable Long id,
                                                  @Valid @RequestBody DatasetRequest request) {
        return ResponseEntity.ok(datasetService.update(id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Supprimer un dataset")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        datasetService.delete(id);
        return ResponseEntity.noContent().build();
    }
}

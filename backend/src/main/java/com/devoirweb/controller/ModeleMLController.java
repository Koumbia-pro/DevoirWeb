package com.devoirweb.controller;

import com.devoirweb.dto.request.ModeleMLRequest;
import com.devoirweb.dto.response.ModeleMLResponse;
import com.devoirweb.service.ModeleMLService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/modeles")
@RequiredArgsConstructor
@Tag(name = "Modèles ML", description = "Gestion des modèles de Machine Learning")
public class ModeleMLController {

    private final ModeleMLService modeleMLService;

    @GetMapping
    @Operation(summary = "Lister tous les modèles ML")
    public ResponseEntity<List<ModeleMLResponse>> getAll() {
        return ResponseEntity.ok(modeleMLService.findAll());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Récupérer un modèle ML par son id")
    public ResponseEntity<ModeleMLResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(modeleMLService.findById(id));
    }

    @PostMapping
    @Operation(summary = "Créer un nouveau modèle ML")
    public ResponseEntity<ModeleMLResponse> create(@Valid @RequestBody ModeleMLRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(modeleMLService.create(request));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Modifier un modèle ML existant")
    public ResponseEntity<ModeleMLResponse> update(@PathVariable Long id,
                                                   @Valid @RequestBody ModeleMLRequest request) {
        return ResponseEntity.ok(modeleMLService.update(id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Supprimer un modèle ML")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        modeleMLService.delete(id);
        return ResponseEntity.noContent().build();
    }
}

package com.devoirweb.service;

import com.devoirweb.dto.request.ModeleMLRequest;
import com.devoirweb.dto.response.ModeleMLResponse;
import com.devoirweb.entity.ModeleML;
import com.devoirweb.exception.DuplicateResourceException;
import com.devoirweb.exception.ResourceNotFoundException;
import com.devoirweb.repository.ModeleMLRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ModeleMLService {

    private final ModeleMLRepository modeleMLRepository;

    @Transactional(readOnly = true)
    public List<ModeleMLResponse> findAll() {
        return modeleMLRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ModeleMLResponse findById(Long id) {
        ModeleML modele = modeleMLRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Modèle ML introuvable avec l'id : " + id));
        return toResponse(modele);
    }

    public ModeleMLResponse create(ModeleMLRequest request) {
        if (modeleMLRepository.existsByNomIgnoreCase(request.getNom())) {
            throw new DuplicateResourceException("Un modèle avec ce nom existe déjà : " + request.getNom());
        }
        ModeleML modele = ModeleML.builder()
                .nom(request.getNom())
                .type(request.getType())
                .algorithme(request.getAlgorithme())
                .version(request.getVersion())
                .build();
        return toResponse(modeleMLRepository.save(modele));
    }

    public ModeleMLResponse update(Long id, ModeleMLRequest request) {
        ModeleML modele = modeleMLRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Modèle ML introuvable avec l'id : " + id));

        modele.setNom(request.getNom());
        modele.setType(request.getType());
        modele.setAlgorithme(request.getAlgorithme());
        modele.setVersion(request.getVersion());

        return toResponse(modeleMLRepository.save(modele));
    }

    public void delete(Long id) {
        if (!modeleMLRepository.existsById(id)) {
            throw new ResourceNotFoundException("Modèle ML introuvable avec l'id : " + id);
        }
        modeleMLRepository.deleteById(id);
    }

    private ModeleMLResponse toResponse(ModeleML modele) {
        return ModeleMLResponse.builder()
                .id(modele.getId())
                .nom(modele.getNom())
                .type(modele.getType())
                .algorithme(modele.getAlgorithme())
                .version(modele.getVersion())
                .dateCreation(modele.getDateCreation())
                .nombreExperimentations(modele.getExperimentations() != null ? modele.getExperimentations().size() : 0)
                .build();
    }
}

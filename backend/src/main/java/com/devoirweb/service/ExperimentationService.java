package com.devoirweb.service;

import com.devoirweb.dto.request.ExperimentationRequest;
import com.devoirweb.dto.response.ExperimentationResponse;
import com.devoirweb.entity.Dataset;
import com.devoirweb.entity.Experimentation;
import com.devoirweb.entity.ModeleML;
import com.devoirweb.exception.ResourceNotFoundException;
import com.devoirweb.repository.DatasetRepository;
import com.devoirweb.repository.ExperimentationRepository;
import com.devoirweb.repository.ModeleMLRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ExperimentationService {

    private final ExperimentationRepository experimentationRepository;
    private final DatasetRepository datasetRepository;
    private final ModeleMLRepository modeleMLRepository;

    @Transactional(readOnly = true)
    public List<ExperimentationResponse> findAll() {
        return experimentationRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ExperimentationResponse findById(Long id) {
        Experimentation exp = experimentationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expérimentation introuvable avec l'id : " + id));
        return toResponse(exp);
    }

    public ExperimentationResponse create(ExperimentationRequest request) {
        Dataset dataset = datasetRepository.findById(request.getDatasetId())
                .orElseThrow(() -> new ResourceNotFoundException("Dataset introuvable avec l'id : " + request.getDatasetId()));
        ModeleML modele = modeleMLRepository.findById(request.getModeleId())
                .orElseThrow(() -> new ResourceNotFoundException("Modèle ML introuvable avec l'id : " + request.getModeleId()));

        Experimentation exp = Experimentation.builder()
                .dataset(dataset)
                .modele(modele)
                .accuracy(request.getAccuracy())
                .f1Score(request.getF1Score())
                .dureeEntrainement(request.getDureeEntrainement())
                .build();

        return toResponse(experimentationRepository.save(exp));
    }

    public ExperimentationResponse update(Long id, ExperimentationRequest request) {
        Experimentation exp = experimentationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expérimentation introuvable avec l'id : " + id));

        Dataset dataset = datasetRepository.findById(request.getDatasetId())
                .orElseThrow(() -> new ResourceNotFoundException("Dataset introuvable avec l'id : " + request.getDatasetId()));
        ModeleML modele = modeleMLRepository.findById(request.getModeleId())
                .orElseThrow(() -> new ResourceNotFoundException("Modèle ML introuvable avec l'id : " + request.getModeleId()));

        exp.setDataset(dataset);
        exp.setModele(modele);
        exp.setAccuracy(request.getAccuracy());
        exp.setF1Score(request.getF1Score());
        exp.setDureeEntrainement(request.getDureeEntrainement());

        return toResponse(experimentationRepository.save(exp));
    }

    public void delete(Long id) {
        if (!experimentationRepository.existsById(id)) {
            throw new ResourceNotFoundException("Expérimentation introuvable avec l'id : " + id);
        }
        experimentationRepository.deleteById(id);
    }

    private ExperimentationResponse toResponse(Experimentation exp) {
        return ExperimentationResponse.builder()
                .id(exp.getId())
                .datasetId(exp.getDataset().getId())
                .datasetNom(exp.getDataset().getNom())
                .modeleId(exp.getModele().getId())
                .modeleNom(exp.getModele().getNom())
                .accuracy(exp.getAccuracy())
                .f1Score(exp.getF1Score())
                .dureeEntrainement(exp.getDureeEntrainement())
                .dateExecution(exp.getDateExecution())
                .build();
    }
}

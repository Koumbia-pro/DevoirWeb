package com.devoirweb.service;

import com.devoirweb.dto.request.DatasetRequest;
import com.devoirweb.dto.response.DatasetResponse;
import com.devoirweb.entity.Dataset;
import com.devoirweb.exception.DuplicateResourceException;
import com.devoirweb.exception.ResourceNotFoundException;
import com.devoirweb.repository.DatasetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class DatasetService {

    private final DatasetRepository datasetRepository;

    @Transactional(readOnly = true)
    public List<DatasetResponse> findAll() {
        return datasetRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public DatasetResponse findById(Long id) {
        Dataset dataset = datasetRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Dataset introuvable avec l'id : " + id));
        return toResponse(dataset);
    }

    public DatasetResponse create(DatasetRequest request) {
        if (datasetRepository.existsByNomIgnoreCase(request.getNom())) {
            throw new DuplicateResourceException("Un dataset avec ce nom existe déjà : " + request.getNom());
        }
        Dataset dataset = Dataset.builder()
                .nom(request.getNom())
                .description(request.getDescription())
                .source(request.getSource())
                .nombreObservations(request.getNombreObservations())
                .format(request.getFormat())
                .build();
        return toResponse(datasetRepository.save(dataset));
    }

    public DatasetResponse update(Long id, DatasetRequest request) {
        Dataset dataset = datasetRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Dataset introuvable avec l'id : " + id));

        dataset.setNom(request.getNom());
        dataset.setDescription(request.getDescription());
        dataset.setSource(request.getSource());
        dataset.setNombreObservations(request.getNombreObservations());
        dataset.setFormat(request.getFormat());

        return toResponse(datasetRepository.save(dataset));
    }

    public void delete(Long id) {
        if (!datasetRepository.existsById(id)) {
            throw new ResourceNotFoundException("Dataset introuvable avec l'id : " + id);
        }
        datasetRepository.deleteById(id);
    }

    private DatasetResponse toResponse(Dataset dataset) {
        return DatasetResponse.builder()
                .id(dataset.getId())
                .nom(dataset.getNom())
                .description(dataset.getDescription())
                .source(dataset.getSource())
                .nombreObservations(dataset.getNombreObservations())
                .format(dataset.getFormat())
                .dateAjout(dataset.getDateAjout())
                .nombreExperimentations(dataset.getExperimentations() != null ? dataset.getExperimentations().size() : 0)
                .build();
    }
}

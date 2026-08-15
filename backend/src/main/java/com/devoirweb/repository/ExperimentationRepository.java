package com.devoirweb.repository;

import com.devoirweb.entity.Experimentation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExperimentationRepository extends JpaRepository<Experimentation, Long> {
    List<Experimentation> findByDatasetId(Long datasetId);
    List<Experimentation> findByModeleId(Long modeleId);
}

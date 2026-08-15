package com.devoirweb.repository;

import com.devoirweb.entity.Dataset;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DatasetRepository extends JpaRepository<Dataset, Long> {
    boolean existsByNomIgnoreCase(String nom);
}

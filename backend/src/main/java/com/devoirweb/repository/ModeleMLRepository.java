package com.devoirweb.repository;

import com.devoirweb.entity.ModeleML;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ModeleMLRepository extends JpaRepository<ModeleML, Long> {
    boolean existsByNomIgnoreCase(String nom);
}

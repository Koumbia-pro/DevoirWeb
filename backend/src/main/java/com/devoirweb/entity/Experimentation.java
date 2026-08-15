package com.devoirweb.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "experimentations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Experimentation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "dataset_id", nullable = false)
    @JsonBackReference("dataset-exp")
    private Dataset dataset;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "modele_id", nullable = false)
    @JsonBackReference("modele-exp")
    private ModeleML modele;

    @Column(nullable = false)
    private Double accuracy;

    @Column(name = "f1_score", nullable = false)
    private Double f1Score;

    @Column(name = "duree_entrainement")
    private Long dureeEntrainement; // en secondes

    @Column(name = "date_execution", nullable = false, updatable = false)
    private LocalDateTime dateExecution;

    @PrePersist
    protected void onCreate() {
        this.dateExecution = LocalDateTime.now();
    }
}

package com.projet.stage.Repositories;

import com.projet.stage.Entities.Candidat;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CandidatRepository extends JpaRepository<Candidat, Long> {
    List<Candidat> findAll();

    void deleteById(Long id);

    Candidat findByEmail(String email);
}

package com.projet.stage.Repositories;

import com.projet.stage.Entities.Offre;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OffreRepository extends JpaRepository<Offre, Long> {

    Offre save(Offre offre);
    List<Offre> findAll();
}

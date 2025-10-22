package com.projet.stage.Repositories;

import com.projet.stage.Entities.Postulation;
import com.projet.stage.Entities.PostulationRq;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PostulationRepository extends JpaRepository<Postulation, Long> {

    boolean existsByCandidatIdAndOffreId(Long idCandidat, Long idOffre);
    List<Postulation> findByCandidatId(long id);
}

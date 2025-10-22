package com.projet.stage.Services;

import com.projet.stage.Entities.Postulation;
import com.projet.stage.Entities.PostulationRq;

import java.util.List;
import java.util.Optional;

public interface PostulationService {

    Postulation ajouterReservation(PostulationRq postulationRq);

    List<Postulation> listeReservation();

    List<Postulation> GetOffreByCandidat(Long id);

    Optional<Postulation> getReservationById(long id);
}

package com.projet.stage.Services;

import com.projet.stage.Entities.Offre;

import java.util.List;
import java.util.Optional;

public interface OffreService {

    Offre ajouter(Offre offre);
    List<Offre> consulter();
    Optional<Offre> ConsulterOffreById(Long idOffre);
}

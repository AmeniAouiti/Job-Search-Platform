package com.projet.stage.Services;

import com.projet.stage.Entities.Candidat;

import java.util.List;
import java.util.Optional;

public interface CandidatService {

    Candidat ajouter(Candidat candidat);
    List<Candidat> consulter();
    void supprimer(Long id);
    Optional<Candidat> GetCandidatById(Long idCandidat);
    Candidat login(Candidat candidat);
}

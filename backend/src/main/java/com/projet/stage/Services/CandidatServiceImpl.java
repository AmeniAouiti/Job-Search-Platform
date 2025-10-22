package com.projet.stage.Services;

import com.projet.stage.Entities.Candidat;
import com.projet.stage.Entities.Contact;
import com.projet.stage.Repositories.CandidatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service

public class CandidatServiceImpl implements CandidatService{

@Autowired
    CandidatRepository candidatRepository;

    @Override
    public Candidat ajouter(Candidat candidat) {
        return candidatRepository.save(candidat);
    }

    @Override
    public List<Candidat> consulter() {
        return candidatRepository.findAll();
    }

    @Override
    public void supprimer(Long id) {
        candidatRepository.deleteById(id);
    }

    @Override
    public Optional<Candidat> GetCandidatById(Long idCandidat) {
        return candidatRepository.findById(idCandidat);
    }

    public Candidat login(Candidat candidat) {
        Candidat existingCandidat = candidatRepository.findByEmail(candidat.getEmail());
        if (existingCandidat != null && existingCandidat.getMdp().equals(candidat.getMdp())) {
            return existingCandidat;
        } else {
            throw new RuntimeException("Invalid email or password");
        }
    }
}

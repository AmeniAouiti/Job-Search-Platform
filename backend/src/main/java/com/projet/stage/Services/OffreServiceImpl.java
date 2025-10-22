package com.projet.stage.Services;


import com.projet.stage.Entities.Contact;
import com.projet.stage.Entities.Offre;
import com.projet.stage.Repositories.OffreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OffreServiceImpl implements OffreService{

    @Autowired
    OffreRepository offreRepository;
    @Override
    public Offre ajouter(Offre offre) {
        return offreRepository.save(offre);
    }

    @Override
    public List<Offre> consulter() {
        return offreRepository.findAll();
    }

    @Override
    public Optional<Offre> ConsulterOffreById(Long idOffre) {
        return offreRepository.findById(idOffre);
    }
}

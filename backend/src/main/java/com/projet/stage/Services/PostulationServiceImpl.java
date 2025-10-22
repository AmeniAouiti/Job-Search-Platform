package com.projet.stage.Services;

import com.projet.stage.Entities.Candidat;
import com.projet.stage.Entities.Offre;
import com.projet.stage.Entities.Postulation;
import com.projet.stage.Entities.PostulationRq;
import com.projet.stage.Repositories.PostulationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PostulationServiceImpl implements  PostulationService{

    @Autowired
    OffreService offreService;
    @Autowired
    CandidatService candidatService;
    @Autowired
    PostulationRepository postulationRepository;
    @Override
    public Postulation ajouterReservation(PostulationRq postulationRq) {
        Optional<Offre> offre = offreService.ConsulterOffreById(postulationRq.getIdOffre());
        Optional<Candidat> candidat = candidatService.GetCandidatById(postulationRq.getIdCandidat());
        if (offre.isPresent() && candidat.isPresent()) {
            if(!this.postulationRepository.existsByCandidatIdAndOffreId(postulationRq.getIdCandidat(),postulationRq.getIdOffre()))
                return postulationRepository.save(new Postulation(offre.get(),candidat.get(),postulationRq.getCv()));
            else return null;
        }
        else
            return null;
    }

    @Override
    public List<Postulation> listeReservation() {
        return postulationRepository.findAll();
    }

    @Override
    public List<Postulation> GetOffreByCandidat(Long id) {
        return postulationRepository.findByCandidatId(id);
    }

    @Override
    public Optional<Postulation> getReservationById(long id) {
        return Optional.of(postulationRepository.getReferenceById(id));
    }
}

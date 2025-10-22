package com.projet.stage.RestController;


import com.projet.stage.Entities.Postulation;
import com.projet.stage.Entities.PostulationRq;
import com.projet.stage.Repositories.PostulationRepository;
import com.projet.stage.Services.CandidatService;
import com.projet.stage.Services.OffreService;
import com.projet.stage.Services.PostulationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")
@RequestMapping(value = "/postulation")

public class PostulationRestController {

    @Autowired
    PostulationService postulationService;
    @RequestMapping(method = RequestMethod.POST)
    public Postulation ajouterReservation(@RequestBody PostulationRq postulationRq){
        return (Postulation) postulationService.ajouterReservation(postulationRq);
    }
    @RequestMapping("get-all-by-id-Client/{id}")
    public List<Postulation> listReservationByClient(@PathVariable Long id){
        return postulationService.GetOffreByCandidat(id);
    }




    @RequestMapping(method = RequestMethod.GET )
    public List<Postulation> afficherCommande(){
        return postulationService.listeReservation();

    }

    @RequestMapping(value = "/{id}" , method = RequestMethod.GET)
    public Optional<Postulation> getReservationById(@PathVariable("id") long id){

        Optional<Postulation> reservation = postulationService.getReservationById(id);
        return reservation;
    }
}

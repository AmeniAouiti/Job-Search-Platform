package com.projet.stage.RestController;

import com.projet.stage.Entities.Candidat;
import com.projet.stage.Services.CandidatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
@RequestMapping(value = "/candidat")  // Modified for correct API path
public class CandidatRestController {

    @Autowired
    CandidatService candidatService;

    // Add Candidat
    @RequestMapping(method = RequestMethod.POST)
    public Candidat ajouterCandidat(@RequestBody Candidat candidat) {
        return candidatService.ajouter(candidat);
    }

    // Delete Candidat
    @RequestMapping(value = "/{id}", method = RequestMethod.DELETE)
    public void supprimerCandidat(@PathVariable("id") Long id) {
        candidatService.supprimer(id);
    }

    // Get List of Candidates
    @RequestMapping(method = RequestMethod.GET)
    public List<Candidat> consulterCandidat() {
        return candidatService.consulter();
    }

    // **Login Endpoint**
    @PostMapping("/login")   // Add this endpoint for login
    public Candidat loginCandidat(@RequestBody Candidat candidat) {
        return candidatService.login(candidat);
    }
}

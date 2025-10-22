package com.projet.stage.RestController;

import com.projet.stage.Entities.Offre;
import com.projet.stage.Services.OffreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@CrossOrigin("*")
@RequestMapping(value = "/offre")


public class OffreRestController {
    @Autowired
    OffreService offreService;


    @RequestMapping(method = RequestMethod.POST )
    public Offre ajouterOffre (@RequestBody Offre offre){
        return offreService.ajouter(offre);

    }

    @RequestMapping(method = RequestMethod.GET )
    public List<Offre> consulterOffre(){
        return offreService.consulter();

    }
}

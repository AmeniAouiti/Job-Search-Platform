package com.projet.stage.RestController;

import com.projet.stage.Entities.Contact;
import com.projet.stage.Services.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin("*")
@RequestMapping(value = "/contact")

public class ContactRestController {

    @Autowired
    ContactService contactService;

    @RequestMapping(method = RequestMethod.POST )
    public Contact ajouterContact (@RequestBody Contact contact){
       return contactService.ajouter(contact);

    }

    @RequestMapping(value = "/{id}", method = RequestMethod.DELETE )
    public void supprimerContact(@PathVariable("id") Long id){
        contactService.supprimer(id);

    }
    @RequestMapping(method = RequestMethod.GET )
    public List<Contact> consulterContact(){
        return contactService.consulter();

    }

}

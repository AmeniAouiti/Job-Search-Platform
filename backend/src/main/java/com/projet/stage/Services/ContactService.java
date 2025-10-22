package com.projet.stage.Services;

import com.projet.stage.Entities.Contact;

import java.util.List;

public interface ContactService {

    Contact ajouter(Contact contact);
    List<Contact> consulter();
    void supprimer(Long id);

}

package com.projet.stage.Services;

import com.projet.stage.Entities.Contact;
import com.projet.stage.Repositories.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContactServiceImpl implements ContactService{
    @Autowired
    ContactRepository contactRepository;

    @Override
    public Contact ajouter(Contact contact) {
        return contactRepository.save(contact);
    }

    @Override
    public List<Contact> consulter() {
        return contactRepository.findAll();
    }

    @Override
    public void supprimer(Long id) {
        contactRepository.deleteById(id);
    }

}

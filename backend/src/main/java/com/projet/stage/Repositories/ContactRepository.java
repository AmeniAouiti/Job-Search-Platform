package com.projet.stage.Repositories;

import com.projet.stage.Entities.Contact;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContactRepository extends JpaRepository<Contact, Long> {

    List<Contact> findAll();

    void deleteById(Long id);
}

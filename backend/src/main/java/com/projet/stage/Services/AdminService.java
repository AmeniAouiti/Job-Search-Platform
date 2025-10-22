package com.projet.stage.Services;

import com.projet.stage.Entities.Admin;

import java.util.List;
import java.util.Optional;

public interface AdminService {

    Admin ajouteradmin(Admin admin);
    Admin modifieradmin(Admin admin);
    void supprimeradmin(Long id);
    List<Admin>afficheradmin();
    Optional<Admin>afficheradminbyid(Long id);

}

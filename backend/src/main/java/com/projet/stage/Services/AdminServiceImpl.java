package com.projet.stage.Services;

import com.projet.stage.Entities.Admin;
import com.projet.stage.Repositories.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service

public class AdminServiceImpl implements AdminService{

    @Autowired
    AdminRepository adminRepository;
    @Override
    public Admin ajouteradmin(Admin admin) {
        return adminRepository.save(admin);
    }

    @Override
    public Admin modifieradmin(Admin admin) {
        return adminRepository.save(admin);
    }

    @Override
    public void supprimeradmin(Long id) {
        adminRepository.deleteById(id);
    }

    @Override
    public List<Admin> afficheradmin() {
        return adminRepository.findAll();
    }

    @Override
    public Optional<Admin> afficheradminbyid(Long id) {
        return adminRepository.findById(id);
    }
}

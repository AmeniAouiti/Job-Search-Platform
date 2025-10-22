package com.projet.stage.Repositories;

import com.projet.stage.Entities.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminRepository extends JpaRepository <Admin, Long> {
    Admin findAdminByEmail(String email);

    boolean existsByEmail(String email);
}
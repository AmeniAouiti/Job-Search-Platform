package com.projet.stage.Entities;

import jakarta.persistence.Column;
import jakarta.persistence.Lob;

public class PostulationRq {
    private  Long idCandidat;
    private  Long idOffre;
    @Column(columnDefinition = "LONGTEXT")
    @Lob
    private String cv;

    public Long getIdCandidat() {
        return idCandidat;
    }

    public void setIdCandidat(Long idCandidat) {
        this.idCandidat = idCandidat;
    }

    public Long getIdOffre() {
        return idOffre;
    }

    public void setIdOffre(Long idOffre) {
        this.idOffre = idOffre;
    }

    public String getCv() {
        return cv;
    }

    public void setCv(String cv) {
        this.cv = cv;
    }
}

package com.sethu.incident_platform.service;

import com.sethu.incident_platform.entity.Incident;
import com.sethu.incident_platform.repository.IncidentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class IncidentService {

    private final IncidentRepository incidentRepository;

    public IncidentService(IncidentRepository incidentRepository) {
        this.incidentRepository = incidentRepository;
    }

    public Incident createIncident(Incident incident) {
        incident.setId(null);
        return incidentRepository.save(incident);
    }

    public List<Incident> getAllIncidents() {
        return incidentRepository.findAll();
    }

    public void deleteIncident(Long id) {
        incidentRepository.deleteById(id);
    }

    public Incident getIncidentById(Long id) {
        return incidentRepository.findById(id).orElse(null);
    }

    public Incident updateIncident(Long id, Incident incident) {

        Incident existingIncident =
                incidentRepository.findById(id)
                        .orElseThrow(() -> new RuntimeException("Incident not found"));

        existingIncident.setTitle(incident.getTitle());
        existingIncident.setDescription(incident.getDescription());
        existingIncident.setSeverity(incident.getSeverity());
        existingIncident.setStatus(incident.getStatus());
        existingIncident.setAssignedTo(incident.getAssignedTo());

        return incidentRepository.save(existingIncident);
    }
}
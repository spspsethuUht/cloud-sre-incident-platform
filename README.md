# Cloud SRE Incident Platform

A Full-Stack Incident Management Platform built using Spring Boot and React to simulate real-world SRE, Platform Engineering, DevOps, and Cloud Operations workflows.

The platform allows operations teams to create, track, update, and manage production incidents commonly found in enterprise Kubernetes and cloud environments.

---

## Project Overview

Modern organizations running workloads on Kubernetes, AWS, GCP, and cloud-native platforms frequently encounter incidents such as:

- High CPU Utilization
- High Memory Usage
- Node Failures
- Pod Crashes
- Service Availability Issues
- Database Connectivity Problems
- Application Performance Degradation

This project provides a centralized Incident Management Platform to track and manage such operational incidents.

---

## Architecture

```text
React Frontend
      |
      v
Axios REST Calls
      |
      v
Spring Boot REST APIs
      |
      v
Spring Data JPA
      |
      v
MySQL 8.0 Database (Docker Container: mysql-incidentdb)

(Upcoming)

MySQL
Docker
Docker Compose
Kubernetes
Prometheus
Grafana
Datadog
Trivy
CodeQL
```

---

## Technology Stack

### Frontend

- React
- Axios
- JavaScript
- HTML5
- CSS

### Backend

- Java 21
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate

### Database

- H2 Database

### Build Tool

- Maven

### API Testing

- Postman

### IDE

- IntelliJ IDEA

---

## Features Implemented

### Incident Management

- Create Incident
- View All Incidents
- View Incident by ID
- Update Incident
- Delete Incident

### Dashboard

- Incident Creation Form
- Incident Listing Table
- Auto Refresh After Creation

### Backend APIs

```http
POST   /api/incidents

GET    /api/incidents

GET    /api/incidents/{id}

PUT    /api/incidents/{id}

DELETE /api/incidents/{id}
```

---

## Incident Data Model

| Field | Type |
|---------|---------|
| id | Long |
| title | String |
| description | String |
| severity | String |
| status | String |
| assignedTo | String |
| createdAt | LocalDateTime |

---

## Sample Incident

```json
{
  "title": "High CPU on EKS Node",
  "description": "CPU utilization crossed 95 percent",
  "severity": "CRITICAL",
  "status": "OPEN",
  "assignedTo": "Sethu"
}
```

---

## Screenshots

### Incident Creation Screen

![Incident Creation](screenshots/04-incident-create.png)

### Incident Dashboard

![Incident Dashboard](screenshots/05-api-response.png)

### Incident API Response

![API Response](screenshots/06-incident-dashboard.png)
![API Response](screenshots/02-printing-updated-incident.png)
![API Response](screenshots/01-get-all-incidents.png)
### Postman Testing (deleting an incident)

![Postman Test](screenshots/03-deleting-one-incident-postman-testing.png)

### Connecting to MySQL DB running in Docker Container
![Incident Dashboard](screenshots/07-MySQL-Running-in-Docker-container.png)

---

## Project Structure

```text
cloud-sre-incident-platform

+-- backend
¦   +-- incident-platform
¦       +-- src
¦       +-- pom.xml
¦       +-- ...
¦
+-- frontend
¦
+-- screenshots
¦
+-- README.md
```

---

## Completed Milestones

### Day 1

- Spring Boot Project Setup
- Maven Configuration
- H2 Database Integration
- Spring Data JPA
- Hibernate Configuration
- CRUD REST APIs
- Postman Testing

### Day 2

- React Application Setup
- Axios Integration
- Create Incident Form
- Incident Dashboard
- Display Incident List
- Frontend and Backend Integration

---

### Day 3

- Provisioned MySQL 8.0 Docker container (`mysql-incidentdb`) with database `incidentdb`
- Configured Spring Boot (`application.properties`) to connect to MySQL instead of H2
- Verified end-to-end persistence by creating incidents in the React UI and confirming rows in MySQL across restarts

---
## Upcoming Enhancements
### Day 4

- Dockerize Spring Boot Backend
- Dockerize React Frontend

Dockerized Spring Boot backend using OpenJDK 21 container.
Dockerized React frontend using Node.js 20 container.
Configured Docker networking for container-to-container communication.
Successfully deployed frontend, backend, and MySQL as separate Docker containers.

### Day 5

Day 5 – Docker Compose

Implemented multi-container deployment using Docker Compose.

Services:
- React Frontend
- Spring Boot Backend
- MySQL Database

Features:
- Automatic network creation
- Service discovery
- Persistent database integration
- One-command deployment using Docker Compose

Command:
docker compose up -d

### Day 6

- Prometheus Monitoring
- Grafana Dashboards

### Day 7

- Datadog Integration
- Trivy Security Scanning
- CodeQL Analysis
- Multi-Cloud Architecture Design

---

## Learning Outcomes

This project demonstrates practical experience with:

- Full Stack Development
- REST APIs
- React Integration
- Spring Boot Development
- JPA/Hibernate
- Incident Management Workflows
- SRE Concepts
- Platform Engineering Foundations

---

## Author

Sethu

Cloud | SRE | DevOps | Platform Engineering | Kubernetes | AWS | Terraform | Observability

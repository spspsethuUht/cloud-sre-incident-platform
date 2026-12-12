# Cloud SRE Incident Platform

A cloud-native Incident Management Platform built using Spring Boot and designed for SRE, DevOps, Platform Engineering, and Multi-Cloud Operations use cases.

This project simulates real-world incident management scenarios commonly encountered in enterprise environments such as AWS EKS, GCP GKE, Kubernetes clusters, and distributed cloud platforms.

---

## Project Objective

Organizations running production workloads often face incidents such as:

- High CPU Utilization
- Memory Exhaustion
- Application Latency
- Pod Crashes
- Node Failures
- Database Connectivity Issues
- Service Availability Issues

This platform helps operations teams:

- Create incidents
- Track incident status
- Update incident ownership
- Manage incident lifecycle
- Query incidents
- Resolve incidents

---

## Technology Stack

### Backend

- Java 21
- Spring Boot 3
- Spring Web
- Spring Data JPA
- Hibernate

### Database

- H2 Database (Day 1)
- MySQL (Planned)

### Build Tool

- Maven

### API Testing

- Postman

### IDE

- IntelliJ IDEA

---

## Project Structure

```text
src/main/java/com/sethu/incident_platform

ÃÄÄ controller
³     ÀÄÄ IncidentController.java
³
ÃÄÄ entity
³     ÀÄÄ Incident.java
³
ÃÄÄ repository
³     ÀÄÄ IncidentRepository.java
³
ÃÄÄ service
³     ÀÄÄ IncidentService.java
³
ÀÄÄ IncidentPlatformApplication.java
```

---

## Incident Data Model

```java
Incident
```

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

## Supported API Operations

### Create Incident

```http
POST /api/incidents
```

Sample Request

```json
{
  "title": "High CPU on EKS Node",
  "description": "CPU utilization crossed 95 percent",
  "severity": "CRITICAL",
  "status": "OPEN",
  "assignedTo": "Rajan"
}
```

---

### Get All Incidents

```http
GET /api/incidents
```

---

### Get Incident By ID

```http
GET /api/incidents/{id}
```

Example:

```http
GET /api/incidents/1
```

---

### Update Incident

```http
PUT /api/incidents/{id}
```

Example:

```json
{
  "title": "High Memory on EKS Node",
  "description": "Memory utilization crossed 95 percent",
  "severity": "CRITICAL",
  "status": "IN_PROGRESS",
  "assignedTo": "Rajan"
}
```

---

### Delete Incident

```http
DELETE /api/incidents/{id}
```

Example:

```http
DELETE /api/incidents/1
```

---

## Sample Incident Scenarios

### Critical Memory Usage

```text
Title:
High Memory on EKS Node

Severity:
CRITICAL

Status:
OPEN

Assigned To:
Rajan
```

### High Latency

```text
Title:
High Latency on EKS Node

Severity:
NON-CRITICAL

Status:
RESOLVED

Assigned To:
Murugan
```

### Node Failure

```text
Title:
EKS Node Unavailable

Severity:
CRISIS

Status:
PENDING

Assigned To:
Ravi
```

---

## Day 1 Progress

- [x] Spring Boot Project Setup
- [x] Maven Build
- [x] H2 Database Integration
- [x] Hibernate / JPA Configuration
- [x] Incident Entity
- [x] Repository Layer
- [x] Service Layer
- [x] REST Controller
- [x] Create API
- [x] Get All API
- [x] Get By ID API
- [x] Update API
- [x] Delete API
- [x] Postman Testing

---

## Upcoming Enhancements

### Day 2

- React Frontend
- Axios Integration
- Incident Dashboard

### Day 3

- Docker
- Containerization

### Day 4

- Kubernetes Deployment
- Service
- ConfigMap
- Secret

### Day 5

- Prometheus
- Grafana

### Day 6

- Trivy
- CodeQL
- GitHub Actions

### Day 7

- Multi-Cloud Architecture
- AWS + GCP Design
- Go Health Exporter
- Datadog Integration

---

## Author

Sethu

Cloud | SRE | DevOps | Platform Engineering | Kubernetes | AWS

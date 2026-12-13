import axios from "axios";

const API_URL =
  "http://localhost:8080/api/incidents";

export const getIncidents = () =>
  axios.get(API_URL);

export const createIncident = (incident) =>
  axios.post(API_URL, incident);

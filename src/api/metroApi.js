const API = "http://localhost:8080/api";

export const fetchStations = async () => {

  const response = await fetch(`${API}/stations`);

  return response.json();
};

export const fetchRoute = async (from, to) => {

  const response = await fetch(
    `${API}/route?from=${from}&to=${to}`
  );

  return response.json();
};
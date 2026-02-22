// Fonctions responsables de la communication avec les fichiers mock

export const fetchCreator = async (id) => {
  const response = await fetch(`/mock/creators.${id}.json`);
  if (!response.ok) {
    throw new Error("Erreur lors du chargement du créateur");
  }
  return response.json();
};

export const fetchCampaigns = async (id) => {
  const response = await fetch(`/mock/campaigns.${id}.json`);
  if (!response.ok) {
    throw new Error("Erreur lors du chargement des campagnes");
  }
  return response.json();
};

export const fetchSubmissions = async (id) => {
  const response = await fetch(`/mock/submissions.${id}.json`);
  if (!response.ok) {
    throw new Error("Erreur lors du chargement des soumissions");
  }
  return response.json();
};
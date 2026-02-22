import { useEffect, useState } from "react";
import {
  fetchCreator,
  fetchCampaigns,
  fetchSubmissions,
} from "../api/creatorApi";

// Hook personnalisé pour centraliser la logique de récupération des données
export const useCreatorData = (creatorId) => {
  const [creator, setCreator] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        // Chargement parallèle des données
        const [creatorData, campaignsData, submissionsData] =
          await Promise.all([
            fetchCreator(creatorId),
            fetchCampaigns(creatorId),
            fetchSubmissions(creatorId),
          ]);

        setCreator(creatorData);
        setCampaigns(campaignsData);
        setSubmissions(submissionsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [creatorId]);

  return { creator, campaigns, submissions, loading, error };
};
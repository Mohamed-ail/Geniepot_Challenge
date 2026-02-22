import { useParams } from "react-router-dom";
import { useCreatorData } from "../hooks/useCreatorData";
import { calculateStats } from "../utils/statsCalculator";
import ProfileHeader from "../components/ProfileHeader";
import StatsSection from "../components/StatsSection";
import CampaignList from "../components/CampaignList";
import TopSubmissions from "../components/TopSubmissions";

function CreatorPortfolio() {
  const { creatorId } = useParams();

  // Récupération des données via le hook personnalisé
  const { creator, campaigns, submissions, loading, error } =
    useCreatorData(creatorId);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur: {error}</p>;
  if (!creator) return <p>Aucun créateur trouvé</p>;

  // Calcul des statistiques dérivées
  
  const validatedSubmissions = submissions.filter(
  (s) => s.status === "validated"
);

const stats = calculateStats(validatedSubmissions);

  return (
    <div style={{ padding: "20px" }}>
      <ProfileHeader creator={creator} />
      <StatsSection stats={stats} />
     <CampaignList campaigns={campaigns} submissions={validatedSubmissions} />
      <TopSubmissions submissions={submissions} />
      
    </div>
  );
}

export default CreatorPortfolio;
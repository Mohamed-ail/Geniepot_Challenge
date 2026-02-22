function CampaignList({ campaigns, submissions }) {
  return (
    <div style={{ marginBottom: "30px" }}>
      <h3>Past Campaigns</h3>
      <ul>
        {campaigns.map((campaign) => {
          // Filtrer les soumissions validées de cette campagne
          const campaignSubmissions = submissions.filter(
            (s) =>
              s.campaign_id === campaign.id &&
              s.status === "validated"
          );

          return (
            <li key={campaign.id}>
              {campaign.title} - {campaign.brand} (
              {campaignSubmissions.length})
            </li>
          );
        })}
      </ul>
    </div>
  );
}
export default CampaignList;
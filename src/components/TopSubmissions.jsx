// Affiche les 3 meilleures soumissions selon le nombre de vues
function TopSubmissions({ submissions }) {
  const topSubmissions = [...submissions]
    .sort((a, b) => b.views - a.views)
    .slice(0, 3);

  return (
    <div>
      <h3>Top Submissions</h3>
      <ul>
        {topSubmissions.map((submission) => (
          <li key={submission.id}>
            {submission.campaign_title} | 
            Platform: {submission.platform} | 
            Views: {submission.views} | 
            Earnings: {submission.earning_mad} MAD
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TopSubmissions;
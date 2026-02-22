function StatsSection({ stats }) {
  return (
    <div style={{ marginBottom: "30px" }}>
      <h3>Performance Stats</h3>
      <p>Total Submissions: {stats.totalSubmissions}</p>
      <p>Total Views: {stats.totalViews}</p>
      <p>Total Earnings: {stats.totalEarnings.toFixed(2)} MAD</p>
      <p>Average Views: {Math.round(stats.averageViews)}</p>
      <p>Best Platform: {stats.bestPlatform}</p>
    </div>
  );
}

export default StatsSection;
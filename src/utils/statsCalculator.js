// Fonction utilitaire pour calculer les statistiques dérivées
export const calculateStats = (submissions) => {
  if (!submissions.length) {
    return {
      totalSubmissions: 0,
      totalViews: 0,
      totalEarnings: 0,
      averageViews: 0,
      bestPlatform: null,
    };
  }

  // Nombre total de soumissions
  const totalSubmissions = submissions.length;

  // Somme totale des vues
  const totalViews = submissions.reduce(
    (acc, submission) => acc + submission.views,
    0
  );

  // Somme totale des gains en MAD
  const totalEarnings = submissions.reduce(
    (acc, submission) => acc + submission.earning_mad,
    0
  );

  // Moyenne des vues par soumission
  const averageViews = totalViews / totalSubmissions;

  // Calcul de la plateforme la plus performante
  const platformViews = {};

  submissions.forEach((submission) => {
    platformViews[submission.platform] =
      (platformViews[submission.platform] || 0) + submission.views;
  });

  const bestPlatform = Object.entries(platformViews).sort(
    (a, b) => b[1] - a[1]
  )[0][0];

  return {
    totalSubmissions,
    totalViews,
    totalEarnings,
    averageViews,
    bestPlatform,
  };
};
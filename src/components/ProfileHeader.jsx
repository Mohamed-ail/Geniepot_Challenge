// Composant affichant les informations principales du créateur
function ProfileHeader({ creator }) {
  return (
    <div style={{ marginBottom: "30px" }}>
      <img
        src={creator.avatar}
        alt={creator.name}
        width="120"
        style={{ borderRadius: "50%" }}
      />
      <h2>{creator.name}</h2>
      <p>{creator.username}</p>
      <p>{creator.bio}</p>
    </div>
  );
}

export default ProfileHeader;
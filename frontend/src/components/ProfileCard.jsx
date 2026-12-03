
function ProfileCard({ name, role, experience }) {
  return (
    <div className="profile-card">
      <div className="profile-header">
        <div className="avatar">PS</div>

        <div>
          <h2>{name}</h2>
          <p>{role}</p>
        </div>
      </div>

      <div className="profile-divider"></div>

      <div className="profile-stats">
        <div className="stat">
          <h3>{experience}</h3>
          <p>Experience</p>
        </div>

        <div className="stat">
          <h3>400+</h3>
          <p>LeetCode Problems</p>
        </div>

        <div className="stat">
          <h3>Java</h3>
          <p>Primary Expertise</p>
        </div>
      </div>

      <div className="skills">
        <span>Java</span>
        <span>Spring Boot</span>
        <span>Microservices</span>
        <span>Kafka</span>
        <span>MySQL</span>
        <span>Redis</span>
      </div>
    </div>
  );
}

export default ProfileCard;

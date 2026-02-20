import profileImg from "../assets/side.jpeg";
const TopPart = () => {
  return (
    <div className="section">
      <center><div className="container">
        <img src={profileImg} className="profile-img" alt="profile" />
        <p className="title">Padma Kumar M</p>
      </div></center>
    </div>
  );
};

export default TopPart;
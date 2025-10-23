import carImage from '../assests/car.png'

const Navbar = ({ icon, title, Show }) => {
  const doctorName = localStorage.getItem("doctorName");

  return (
    <nav className="nav">
      <div id="carImageContainer">
        <img src={carImage} id="carImage" alt="image" />
        <h2 id="D">{title}</h2>
      </div>
      <div id="DoctorNameContainer">
        {icon && <img src={icon} id="doctorImage" alt="image" />}
        {Show && (
          <div id="DH">
            <h3>{doctorName}</h3>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
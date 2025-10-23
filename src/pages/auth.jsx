import { Link } from "react-router-dom";
import Navbar from "../components/navbar";

const Auth = () => {
  return (
    <>
      <Navbar title="ورود" Show={false} />
      <div className="page">
        <form id="authForm" action="">
          <Link  to="/drugstoreLogin"  className="baseBtn AuthButtons" >ورود به عنوان مدیر داروخانه</Link>
          <Link to="/doctorLogin" className="baseBtn AuthButtons" >ورود به عنوان پزشک</Link>
        </form>
      </div>
    </>
  );
};

export default Auth;

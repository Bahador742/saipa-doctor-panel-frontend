import axios from "axios";
import { useFormik } from "formik";
import { useContext } from "react";
import Context from "../context";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";

const DrugStoreLogin = () => {
  const { baseURL } = useContext(Context);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
      role: "dsmgr",
    },
    onSubmit: async (values) => {
      try {
        const response = await axios.post(`${baseURL}/auth/login`, values);
        const dsmgrName = response.data?.data?.name;

        if (dsmgrName) {
          localStorage.setItem("doctorName", dsmgrName);
          navigate("/drugstore");
        } else {
          alert(response.data.message);
        }
      } catch (error) {
        console.log(error);
      }
    },
  });

  return (
    <div className="page">
      <Navbar title="ورود" icon="" Show={false} />
      <form className="LoginForm" onSubmit={formik.handleSubmit}>
        <div className="LoginInputsContainer">
          <input
            type="text"
            className="baseInp loginInp"
            {...formik.getFieldProps("username")}
            placeholder="نام کاربری"
          />
          <input
            type="text"
            className="baseInp loginInp"
            {...formik.getFieldProps("password")}
            placeholder="رمز عبور"
          />
        </div>
        <button className="baseBtn loginBtns" type="submit">
          ورود
        </button>
      </form>
    </div>
  );
};

export default DrugStoreLogin;

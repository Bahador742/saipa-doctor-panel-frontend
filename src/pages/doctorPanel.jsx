import { useContext, useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Navbar from "../components/navbar";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import Context from "../context";
import nurseImage from '../assests/nurse.png'
const DoctorPanel = () => {
  const [personID, setPersonID] = useState("");
  const [personInfo, setPersonInfo] = useState({});
  const [perscription, setPerscription] = useState("");
  const {baseURL} = useContext(Context)
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!personID.trim()) return;

    try {
      const res = await axios.post(`${baseURL}/doctor/getPerson`, {
        personID: Number(personID),
      });
       
      if (res.data?.data) {
        setPersonInfo(res.data.data);
      } else {
        alert("شخص مورد نظر یافت نشد");
      }
    } catch (err) {
      console.error(err);
      alert("درخواست شما با ارور مواجه شد");
    }
  };

  const handleSubmitPerscript = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${baseURL}/doctor/addPerscript`, {
        personID: Number(personID),
        content: perscription,
      });
      alert(res.data?.message);
      setPerscription("");
    } catch (err) {
      console.error(err);
      alert("درخواست شما با ارور مواجه شد");
    }
  };

  return (
    <>
      <Navbar icon={nurseImage} Show={true}  title="درمانگاه" />
      <div className="page">
        <form id="DoctorForm">
          <div id="Search">
            <label
              htmlFor="SearchInput"
              style={{ fontWeight: "100", fontSize: "22px" }}
            >
              {" "}
              کد پرسنلی :
            </label>
            <div style={{ display: "flex", alignItems: "center" }}>
              <input
                type="text"
                style={{ fontSize: "20px" }}
                id="SearchInput"
                placeholder="جست و جو"
                value={personID}
                onChange={(e) => setPersonID(e.target.value)}
              />
              <button
                style={{ fontSize: "26px",color:'#777', padding: "5.5px 12px" }}
                id="Button"
                className="baseBtn"
                onClick={handleSearch}
              >
                <FontAwesomeIcon icon={faSearch} />
              </button>
            </div>
          </div>
          <div id="Info">
            <p>نام : {personInfo.firstName || "-"}</p>
            <p>نام خانوادگی : {personInfo.lastName || "-"}</p>
            <p>سن : {personInfo.age ?? "-"}</p>
            <p>محل پست سازمانی : {personInfo.pos || "-"}</p>
          </div>
          <div id="textAreaContainer">
            <div id="SEND">
              <label htmlFor="textArea">نسخه پزشک :</label>
              <button
                id="Submit"
                className="baseBtn"
                onClick={handleSubmitPerscript}
              >
                ثبت نسخه
              </button>
            </div>
            <textarea
              name="textArea"
              id="textArea"
              value={perscription}
              onChange={(e) => setPerscription(e.target.value)}
            ></textarea>
          </div>
        </form>
      </div>
    </>
  );
};

export default DoctorPanel;

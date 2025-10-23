import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Navbar from "../components/navbar";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { useContext, useState } from "react";
import axios from "axios";
import Context from "../context";
import { useFormik } from "formik";
import drugstoreImage from "../assests/drugstore.png";

const DrugStore = () => {
  const { baseURL } = useContext(Context);
  const [personData, setPersonData] = useState(null);
  const [prescriptionData, setPrescriptionData] = useState(null);
  const [drugName, setDrugName] = useState("");

  const formik = useFormik({
    initialValues: {
      personID: "",
    },
    onSubmit: async (values) => {
      try {
        const personResponse = await axios.post(`${baseURL}/dsmgr/getPerson`, {
          personID: Number(values.personID),
        });
        if (personResponse.data?.data) {
          setPersonData(personResponse.data?.data);
        } else {
          alert("شخص مورد نظر یافت نشد");
        }
        const perscriptResponse = await axios.post(
          `${baseURL}/dsmgr/getPerscript`,
          {
            personID: Number(values.personID),
          }
        );
        setPrescriptionData(perscriptResponse.data?.data);
      } catch (error) {
        console.error(error);
      }
    },
  });

  const handleDeletePrescription = async () => {
    if (!prescriptionData) return;
    try {
      await axios.delete(
        `${baseURL}/dsmgr/removePerscript/${formik.values.personID}`
      );
      setPrescriptionData(null);
      alert("نسخه پزشک با موفقیت حذف شد");
    } catch (error) {
      console.error(error);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault()
    await axios.post(`${baseURL}/dsmgr/addDrug`,{name: drugName});
    setDrugName("")
  };

  return (
    <>
      <Navbar title="داروخانه" Show={true} icon={drugstoreImage} />
      <div className="page">
        <form onSubmit={()=>handleSend(e)} id="addDrug">
          <input
            type="text"
            id="addDrugInp"
            value={drugName}
            onChange={(e) => setDrugName(e.target.value)}
            name="drug-name"
            placeholder="افزودن دارو به انبار"
          />
          <button
            type="submit"
            className="baseBtn"
            id="addDrugBtn"
            onClick={handleSend}
          >
            افزودن
          </button>
        </form>
        <form onSubmit={formik.handleSubmit} id="DoctorForm" action="">
          <div id="Search">
            <label
              htmlFor="SearchInput"
              style={{ fontWeight: "100", fontSize: "22px" }}
            >
              کد پرسنلی :
            </label>
            <div style={{ display: "flex", alignItems: "center" }}>
              <input
                type="text"
                style={{ fontSize: "20px" }}
                {...formik.getFieldProps("personID")}
                id="SearchInput"
                placeholder="جست و جو"
              />
              <button
                style={{
                  fontSize: "26px",
                  padding: "5.5px 12px",
                  color: "#777",
                }}
                id="Button"
                type="submit"
                className="baseBtn"
              >
                <FontAwesomeIcon icon={faSearch} />
              </button>
            </div>
          </div>

          <div id="Info">
            <p>نام : {personData?.firstName || "-"}</p>
            <p>نام خانوادگی : {personData?.lastName || "-"}</p>
            <p>سن : {personData?.age || "-"}</p>
            <p>محل پست سازمانی : {personData?.pos || "-"}</p>
          </div>
          <div id="textAreaContainer">
            <div id="SEND">
              <label htmlFor="textArea">نسخه پزشک :</label>
              <button
                id="deletePres"
                className="baseBtn"
                type="button"
                onClick={handleDeletePrescription}
                disabled={!prescriptionData}
              >
                انجام
              </button>
            </div>
            <textarea
              name="textArea"
              readOnly
              id="textArea2"
              value={prescriptionData?.content || ""}
            ></textarea>
            <div id="date">
              <p>
                تاریخ : <br />
                {prescriptionData?.createdAt.substring(0, 19) || "-"}
              </p>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default DrugStore;

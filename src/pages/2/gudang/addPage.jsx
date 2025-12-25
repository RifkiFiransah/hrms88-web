import axios from "axios";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import Select from "react-select";
import Swal from "sweetalert2";

const AddPage = ({ handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  // const id_user = localStorage.getItem("id_user");

  const [optionsKantor, setOptionsKantor] = useState([]);
  const [selectedKantor, setSelectedKantor] = useState(null);

  const fetchKantor = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/kantor`, {
        headers: { Authorization: token },
      });
      const kantorData = response.data;
      const options = kantorData.kantor.map((kantor) => ({
        value: kantor.id_kantor,
        label: kantor.nama_kantor,
      }));
      console.log("Kantor :", options);
      
      setOptionsKantor(options);
    } catch (error) {
      console.error("Error fetching kantor data:", error);
    }
  };

  useEffect(() => {
    fetchKantor();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [formData, setFormData] = useState({
    nama_gudang: "",
    id_kantor: "",
    latitude: "",
    longitude: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = async () => {
    if (!formData.nama_gudang) {
      Swal.fire({
        title: "Peringatan",
        text: "Nama Gudang tidak boleh kosong",
        icon: "warning",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }
    const payload = {
      nama_gudang: formData.nama_gudang,
      id_kantor: formData.id_kantor,
      latitude: formData.latitude,
      longitude: formData.longitude,
    };
    let loadingTimeout;
    let loadingShown = false;
    try {
      loadingTimeout = setTimeout(() => {
        loadingShown = true;
        Swal.fire({
          title: "Mohon tunggu...",
          text: "Sedang memproses data",
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });
      }, 1000);
     await axios.post(`${API_BASE_URL}/gudang`, payload, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Berhasil",
        text: "Data gudang berhasil ditambahkan",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      }).then(() => {
        handleBackClick();
      });
    } catch (error) {
      console.error("Error update data:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menambahkan data",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className="row">
      <div className="col-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">Tambah Data Gudang</span>
          </div>
        </div>
      </div>

      <div className="col-12 mb-3">
        Klik{" "}
        <button className="fw-bold btn btn-link p-0" onClick={handleBackClick}>
          disini
        </button>{" "}
        untuk kembali ke menu utama Gudang.
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="id_gudang" className="form-label">
          Nama Kantor
        </label>
        <Select
          id="id_kantor"
          options={optionsKantor}
          value={selectedKantor}
          onChange={(selectedOption) => {
            setSelectedKantor(selectedOption);
            setFormData((prev) => ({
              ...prev,
              id_kantor: selectedOption ? selectedOption.value : "",
            }));
          }}
          placeholder="PILIH KANTOR"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nama_gudang" className="form-label">
          Nama Gudang
        </label>
        <input
          type="text"
          className="form-control"
          id="nama_gudang"
          placeholder="NAMA GUDANG"
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="latitude" className="form-label">
          Latitude
        </label>
        <input
          type="text"
          className="form-control"
          id="latitude"
          placeholder="-0"
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="longitude" className="form-label">
          Longitude
        </label>
        <input
          type="text"
          className="form-control"
          id="longitude"
          placeholder="0"
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="proses" className="form-label">
          Proses
        </label>
        <button className="btn btn-primary w-100" onClick={handleSave}>
          SIMPAN DATA
        </button>
      </div>
    </div>
  );
};
AddPage.propTypes = {
  handleBackClick: PropTypes.func.isRequired,
};
export default AddPage;

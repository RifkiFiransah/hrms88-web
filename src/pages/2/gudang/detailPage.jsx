import axios from "axios";
import { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import Select from "react-select";
import Swal from "sweetalert2";

const DetailPage = ({ detailId, handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  // const id_user = localStorage.getItem("id_user");
  const [formData, setFormData] = useState({
    id_kantor: "",
    nama_gudang: "",
    latitude: "",
    longitude: "",
  });
  // const [loading, setLoading] = useState(false);
  const [optionsKantor, setOptionsKantor] = useState([]);
  const [selectedKantor, setSelectedKantor] = useState(null);

  const fetchKantor = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/kantor`, {
        headers: { Authorization: token },
      });
      const kantorData = response.data.kantor;
      const options = kantorData.map((kantor) => ({
        value: kantor.id_kantor,
        label: kantor.nama_kantor,
      }));
      console.log("Kantor :", options);

      setOptionsKantor(options);
    } catch (error) {
      console.error("Error fetching kantor data:", error);
    }
  }, [API_BASE_URL, token]);

  useEffect(() => {
    fetchKantor();
  }, [fetchKantor]);

  const fetchGudang = async (detailId) => {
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
      const response = await axios.get(`${API_BASE_URL}/gudang/${detailId}`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setFormData(response.data);
      
    } catch (error) {
      console.error("Error fetching data:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  useEffect(() => {
    fetchGudang(detailId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, detailId]);

  useEffect(() => {
    // Jalankan logika pencocokan hanya jika daftar kantor sudah terisi
    if (optionsKantor.length > 0 && formData.id_kantor) {
        
        const matchedKantor = optionsKantor.find(
            (option) => option.value == formData.id_kantor
        );
        
        // PENTING: Gunakan '==' atau pastikan tipe data cocok (jika id_kantor string/number)
        
        if (matchedKantor) {
            setSelectedKantor(matchedKantor);
        }
    }
}, [optionsKantor, formData.id_kantor]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleDeleteRow = async () => {
    const result = await Swal.fire({
      title: "Konfirmasi",
      text: `Apakah data Gudang akan dihapus?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Hapus",
      cancelButtonText: "Batal",
    });
    if (result.isConfirmed) {
      // const payload = {};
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
        await axios.delete(
          `${API_BASE_URL}/gudang/${detailId}`,
          {
            headers: { Authorization: token },
          }
        );
        clearTimeout(loadingTimeout);
        if (loadingShown && Swal.isVisible()) Swal.close();
        Swal.fire({
          title: "Berhasil",
          text: "Data Gudang dihapus",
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
          text: "Terjadi kesalahan saat menghapus data",
          icon: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    }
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
      id_kantor: formData.id_kantor,
      nama_gudang: formData.nama_gudang,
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
      await axios.put(
        `${API_BASE_URL}/gudang/${detailId}`,
        payload,
        {
          headers: { Authorization: token },
        }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Berhasil",
        text: "Data Gudang diperbaharui",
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
        text: "Terjadi kesalahan saat memperbarui data",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="mb-3">
          <div className="divider text-start fw-bold">
            <div className="divider-text">
              <span className="menu-header-text fs-6">Detail Data Gudang</span>
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-12 mb-3">
        <div className="">
          Klik{" "}
          <button
            className="fw-bold btn btn-link p-0"
            onClick={handleBackClick}
          >
            disini
          </button>{" "}
          untuk kembali ke menu utama Gudang.
        </div>
      </div>

      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="id_kantor" className="form-label">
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
          value={formData.nama_gudang || ""}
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
          value={formData.latitude || ""}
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
          value={formData.longitude || ""}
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
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="proses" className="form-label">
          Proses
        </label>
        <button className="btn btn-danger w-100" onClick={handleDeleteRow}>
          HAPUS DATA
        </button>
      </div>
    </div>
  );
};

DetailPage.propTypes = {
  detailId: PropTypes.number.isRequired,
  handleBackClick: PropTypes.func.isRequired,
};

export default DetailPage;

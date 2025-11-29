import axios from "axios";
import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Swal from "sweetalert2";

const DetailPage = ({ detailId, handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_user = localStorage.getItem("id_user");
  const [formData, setFormData] = useState({
    id_kantor: detailId,
    nama_kantor: "",
    latitude: "",
    longitude: "",
    updated_by: id_user,
  });

  const fetchKantor = async (detailId) => {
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
      const response = await axios.get(
        `${API_BASE_URL}/kantor/${detailId}`,
        {
          headers: { Authorization: token },
        }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setFormData(response.data.kantor);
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
    fetchKantor(detailId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, detailId]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleDeleteRow = async () => {
    const result = await Swal.fire({
      title: "Konfirmasi",
      text: `Apakah data kantor akan dihapus?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Hapus",
      cancelButtonText: "Batal",
    });
    if (result.isConfirmed) {
      const payload = {
        updated_by: formData.updated_by,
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
       await axios.delete(
          `${API_BASE_URL}/kantor/${detailId}`,
          {
            headers: { Authorization: token },
            data: payload,
          }
        );
        clearTimeout(loadingTimeout);
        if (loadingShown && Swal.isVisible()) Swal.close();
        Swal.fire({
          title: "Berhasil",
          text: "Data Kantor dihapus",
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
    if (!formData.nama_kantor) {
      Swal.fire({
        title: "Peringatan",
        text: "Nama Kantor tidak boleh kosong",
        icon: "warning",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }
    const payload = {
      nama_kantor: formData.nama_kantor,
      latitude: formData.latitude,
      longitude: formData.longitude,
      updated_by: formData.updated_by,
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
        `${API_BASE_URL}/kantor/${detailId}`,
        payload,
        {
          headers: { Authorization: token },
        }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Berhasil",
        text: "Data kantor diperbaharui",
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
              <span className="menu-header-text fs-6">
                Detail Data Kantor
              </span>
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
          untuk kembali ke menu utama Kantor.
        </div>
      </div>

      <div className="col-lg-4 col-md-4 col-sm-12 mb-3">
        <label htmlFor="nama_kantor" className="form-label">
          Nama Kantor
        </label>
        <input
          type="text"
          className="form-control"
          id="nama_kantor"
          placeholder="NAMA KANTOR"
          value={formData.nama_kantor || ""}
          onChange={handleChange}
        />
      </div>
      
      <div className="col-lg-4 col-md-4 col-sm-12 mb-3">
        <label htmlFor="latitude" className="form-label">
          Latitude
        </label>
        <input
          type="number"
          className="form-control"
          id="latitude"
          placeholder="LATITUDE"
          value={formData.latitude || ""}
          onChange={handleChange}
        />
      </div>
      
      <div className="col-lg-4 col-md-4 col-sm-12 mb-3">
        <label htmlFor="longitude" className="form-label">
          Longitude
        </label>
        <input
          type="number"
          className="form-control"
          id="longitude"
          placeholder="LONGITUDE"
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

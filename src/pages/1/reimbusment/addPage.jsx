import axios from "axios";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import Select from "react-select";
import Swal from "sweetalert2";

const AddPage = ({ handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_user = localStorage.getItem("id_user");
  const id_karyawan = localStorage.getItem("id_karyawan");
  const [formData, setFormData] = useState({
    id_karyawan: id_karyawan,
    kegiatan: null,
    lampiran: null,
    status_reimbusment: "MENUNGGU APPROVAL",
    is_deleted: 0,
    nominal: null,
    tanggal: null,
  });

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (id === "lampiran") {
      setFormData((prev) => ({ ...prev, [id]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [id]: value }));
    }
  };

  const handleSave = async () => {
    if (!formData) {
      Swal.fire({
        title: "Peringatan",
        text: "Data tidak boleh kosong",
        icon: "warning",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    const form = new FormData();
    form.append("id_karyawan", formData.id_karyawan);
    form.append("kegiatan", formData.kegiatan);
    form.append("status_reimbusment", formData.status_reimbusment);
    form.append("is_deleted", formData.is_deleted);
    form.append("nominal", formData.nominal);
    form.append("tanggal", formData.tanggal);

    if (formData.lampiran) {
      form.append("lampiran", formData.lampiran);
    }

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

      const response = await axios.post(`${API_BASE_URL}/reimbusment`, form, {
        headers: {
          Authorization: token,
          "Content-Type": "multipart/form-data",
        },
      });

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Berhasil",
        text: "Data Reimbusment berhasil ditambahkan",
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
            <span className="menu-header-text fs-6">
              Tambah Data Pengajuan Reimbusment
            </span>
          </div>
        </div>
      </div>

      <div className="col-12 mb-3">
        Klik{" "}
        <button className="fw-bold btn btn-link p-0" onClick={handleBackClick}>
          disini
        </button>{" "}
        untuk kembali ke menu utama pengajuan Reimbusment.
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="tanggal" className="form-label">
          Tanggal
        </label>
        <input
          type="date"
          className="form-control text-uppercase "
          id="tanggal"
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="kegiatan" className="form-label">
          Kegiatan
        </label>
        <input
          type="text"
          className="form-control"
          id="kegiatan"
          placeholder="Kegiatan"
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nominal" className="form-label">
          Nominal
        </label>
        <input
          type="number"
          className="form-control"
          id="nominal"
          placeholder="0"
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="lampiran" className="form-label">
          File Lampiran
        </label>
        <input
          type="file"
          className="form-control"
          id="lampiran"
          placeholder=""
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

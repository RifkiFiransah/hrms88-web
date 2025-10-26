import axios from "axios";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

const AddPage = ({ handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const [durasi, setDurasi] = useState("");
  const [formData, setFormData] = useState({
    nama_shift: "",
    jam_masuk: null,
    jam_pulang: null,
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = async () => {
    if (!formData.nama_shift || !formData.jam_masuk || !formData.jam_pulang) {
      Swal.fire({
        title: "Peringatan",
        text: "Data tidak boleh kosong",
        icon: "warning",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }
    const payload = {
      nama_shift: formData.nama_shift,
      jam_masuk: formData.jam_masuk,
      jam_pulang: formData.jam_pulang,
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
      const response = await axios.post(`${API_BASE_URL}/shift`, payload, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Berhasil",
        text: "Data Shift berhasil ditambahkan",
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

  const calculateDuration = (start, end) => {
    if (!start || !end) return "";

    const [startHours, startMinutes] = start.split(":").map(Number);
    const [endHours, endMinutes] = end.split(":").map(Number);

    const startDate = new Date(0, 0, 0, startHours, startMinutes);
    const endDate = new Date(0, 0, 0, endHours, endMinutes);

    let diff = (endDate - startDate) / (1000 * 60); // selisih menit
    if (diff < 0) diff += 24 * 60; // lewat tengah malam

    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;

    return `${hours} jam ${minutes} menit`;
  };

  useEffect(() => {
    if (formData.jam_masuk && formData.jam_pulang) {
      const hasilDurasi = calculateDuration(
        formData.jam_masuk,
        formData.jam_pulang
      );
      setDurasi(hasilDurasi);
    }
  }, [formData.jam_masuk, formData.jam_pulang]);

  return (
    <div className="row">
      <div className="col-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">Tambah Data Shift</span>
          </div>
        </div>
      </div>

      <div className="col-12 mb-3">
        Klik{" "}
        <button className="fw-bold btn btn-link p-0" onClick={handleBackClick}>
          disini
        </button>{" "}
        untuk kembali ke menu utama Shift.
      </div>

      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nama_shift" className="form-label">
          Nama Shift
        </label>
        <input
          type="text"
          className="form-control"
          id="nama_shift"
          placeholder="NAMA SHIFT"
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="jam_masuk" className="form-label">
          Jam Mulai
        </label>
        <input
          type="time"
          className="form-control"
          id="jam_masuk"
          placeholder="00:00"
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="jam_pulang" className="form-label">
          Jam Selesai
        </label>
        <input
          type="time"
          className="form-control"
          id="jam_pulang"
          placeholder="00:00"
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="durasi" className="form-label">
          Durasi
        </label>
        <input
          type="text"
          className="form-control"
          id="durasi"
          value={durasi}
          readOnly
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

import axios from "axios";
import PropTypes from "prop-types";
// eslint-disable-next-line no-unused-vars
import { useEffect, useState } from "react";
import Select from "react-select";
import Swal from "sweetalert2";

const optionCutiIzin = [
  { value: "CUTI", label: "CUTI" },
  { value: "IZIN", label: "IZIN" },
];

const AddPage = ({ handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  // eslint-disable-next-line no-unused-vars
  const id_user = localStorage.getItem("id_user");
  const id_karyawan = localStorage.getItem("id_karyawan");
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionCutiIzin, setSelectedOptionCutiIzin] = useState(null);
  const [formData, setFormData] = useState({
    id_karyawan: id_karyawan,
    tanggal_mulai: null,
    tanggal_selesai: null,
    jenis: null,
    alasan: null,
    status: "MENUNGGU APPROVAL",
    disetujui_oleh: null,
    created_by: id_karyawan,
    updated_by: id_karyawan,
    lampiran_cuti_izin: null,
    is_deleted: 0,
  });

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (id === "lampiran_cuti_izin") {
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
    form.append("tanggal_mulai", formData.tanggal_mulai);
    form.append("tanggal_selesai", formData.tanggal_selesai);
    form.append("jenis", formData.jenis);
    form.append("alasan", formData.alasan);
    form.append("status", formData.status);
    form.append("created_by", formData.created_by);
    form.append("updated_by", formData.updated_by);
    form.append("is_deleted", formData.is_deleted);

    if (formData.disetujui_oleh) {
      form.append("disetujui_oleh", formData.disetujui_oleh);
    }

    if (formData.lampiran_cuti_izin) {
      form.append("lampiran_cuti_izin", formData.lampiran_cuti_izin);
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

      // eslint-disable-next-line no-unused-vars
      const response = await axios.post(`${API_BASE_URL}/cuti-izin`, form, {
        headers: {
          Authorization: token,
          "Content-Type": "multipart/form-data",
        },
      });

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Berhasil",
        text: "Data Cuti/Izin berhasil ditambahkan",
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
              Tambah Data Pengajuan Cuti/Izin
            </span>
          </div>
        </div>
      </div>

      <div className="col-12 mb-3">
        Klik{" "}
        <button className="fw-bold btn btn-link p-0" onClick={handleBackClick}>
          disini
        </button>{" "}
        untuk kembali ke menu utama pengajuan Cuti/Izin.
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="jenis" className="form-label">
          Cuti/Izin
        </label>
        <Select
          id="jenis"
          options={optionCutiIzin}
          value={optionCutiIzin.find(
            (option) => option.value === formData.jenis
          )}
          onChange={(selected) => {
            setSelectedOptionCutiIzin(selected);
            setFormData((prev) => ({
              ...prev,
              jenis: selected?.value || null,
            }));
          }}
          placeholder="Pilih Cuti/Izin"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="tanggal_mulai" className="form-label">
          Tanggal Mulai
        </label>
        <input
          type="date"
          className="form-control text-uppercase "
          id="tanggal_mulai"
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="tanggal_selesai" className="form-label">
          Tanggal Selesai
        </label>
        <input
          type="date"
          className="form-control text-uppercase "
          id="tanggal_selesai"
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="alasan" className="form-label">
          Keterangan
        </label>
        <input
          type="text"
          className="form-control"
          id="alasan"
          placeholder="Keterangan Cuti"
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="lampiran_cuti_izin" className="form-label">
          File Lampiran
        </label>
        <input
          type="file"
          className="form-control"
          id="lampiran_cuti_izin"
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

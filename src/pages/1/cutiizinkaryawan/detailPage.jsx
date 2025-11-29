import axios from "axios";
// eslint-disable-next-line no-unused-vars
import { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import Swal from "sweetalert2";
import Select from "react-select";

const optionJenisCutiIzin = [
  { value: "CUTI", label: "CUTI" },
  { value: "IZIN", label: "IZIN" },
];

// eslint-disable-next-line no-unused-vars
const optionStatusCutiIzin = [
  { value: "MENUNGGU APPROVAL", label: "MENUNGGU APPROVAL" },
  { value: "DISETUJUI", label: "DISETUJUI" },
  { value: "DITOLAK", label: "DITOLAK" },
];

const DetailPage = ({ detailId, handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const FILE_BASE_URL = import.meta.env.VITE_FILE_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan_local = localStorage.getItem("id_karyawan");
  // eslint-disable-next-line no-unused-vars
  const id_karyawan = [id_karyawan_local];
  const [formData, setFormData] = useState({
    id_karyawan: id_karyawan_local,
    tanggal_mulai: null,
    tanggal_selesai: null,
    jenis: null,
    alasan: null,
    status: null,
    disetujui_oleh: null,
    created_by: id_karyawan_local,
    updated_by: id_karyawan_local,
    lampiran_cuti_izin: null,
    is_deleted: 0,
  });
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionJenisCutiIzin, setSelectedOptionJenisCutiIzin] =
    useState(null);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionStatusCutiIzin, setSelectedOptionStatusCutiIzin] =
    useState(null);
  const [showModalLampiran, setShowModalLampiran] = useState(false);
  const [previewLampiran, setPreviewLampiran] = useState(null);

  const fetchIzinCuti = async (detailId) => {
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
        `${API_BASE_URL}/cuti-izin/${detailId}`,
        {
          headers: { Authorization: token },
        }
      );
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
    fetchIzinCuti(detailId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, detailId]);

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (id === "lampiran_cuti_izin") {
      setFormData((prev) => ({ ...prev, [id]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [id]: value }));
    }
  };

  // eslint-disable-next-line no-unused-vars
  const handleDeleteRow = async () => {
    const result = await Swal.fire({
      title: "Konfirmasi",
      text: `Apakah data pengajuan Cuti akan dihapus?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Hapus",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      Swal.fire({
        title: "Berhasil",
        text: "Data pengajuan Cuti dihapus",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      }).then(() => {
        handleBackClick();
      });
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
    form.append("status", "DISETUJUI");
    form.append("created_by", formData.created_by);
    form.append("updated_by", formData.updated_by);
    form.append("is_deleted", formData.is_deleted);

    if (formData.disetujui_oleh) {
      form.append("disetujui_oleh", formData.disetujui_oleh);
    }

    // lampiran cuma ditambahkan kalau ada file baru
    if (formData.lampiran_cuti_izin instanceof File) {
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

      const response = await axios.put(
        `${API_BASE_URL}/cuti-izin/${detailId}`,
        form,
        {
          headers: {
            Authorization: token,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Response Update Data:", response.data);

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Berhasil",
        text: "Data Cuti/Izin berhasil diperbarui",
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

  const handleTolak = async () => {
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
    form.append("status", "DITOLAK");
    form.append("created_by", formData.created_by);
    form.append("updated_by", formData.updated_by);
    form.append("is_deleted", formData.is_deleted);

    if (formData.disetujui_oleh) {
      form.append("disetujui_oleh", formData.disetujui_oleh);
    }

    // lampiran cuma ditambahkan kalau ada file baru
    if (formData.lampiran_cuti_izin instanceof File) {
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

      const response = await axios.put(
        `${API_BASE_URL}/cuti-izin/${detailId}`,
        form,
        {
          headers: {
            Authorization: token,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Response Update Data:", response.data);

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Berhasil",
        text: "Data Cuti/Izin berhasil diperbarui",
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
    <>
      <div className="row">
        <div className="col-lg-12">
          <div className="mb-3">
            <div className="divider text-start fw-bold">
              <div className="divider-text">
                <span className="menu-header-text fs-6">
                  Detail Data Pengajuan Cuti/Izin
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
            untuk kembali ke menu utama pengajuan Cuti/Izin.
          </div>
        </div>
        <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
          <label htmlFor="nama" className="form-label">
            Nama Karyawan
          </label>
          <input
            type="text"
            className="form-control text-uppercase "
            id="nama"
            value={formData.nama || ""}
            readOnly
          />
        </div>
        <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
          <label htmlFor="jenis" className="form-label">
            Jenis Cuti/Izin
          </label>
          <Select
            id="jenis"
            options={optionJenisCutiIzin}
            value={optionJenisCutiIzin.find(
              (option) => option.value === formData.jenis
            )}
            onChange={(selected) => {
              setSelectedOptionJenisCutiIzin(selected);
              setFormData((prev) => ({
                ...prev,
                jenis: selected?.value || null,
              }));
            }}
            placeholder="Pilih Cuti/Izin"
            isDisabled={true}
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
            value={formData.tanggal_mulai || ""}
            readOnly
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
            value={formData.tanggal_selesai || ""}
            readOnly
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
            value={formData.alasan || ""}
            readOnly
          />
        </div>
        <div className="col-lg-3 col-md-3 col-sm-12 mb-3 d-none">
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
          <label htmlFor="tampil" className="form-label">
            Tampilkan Lampiran
          </label>
          <button
            className="btn btn-primary w-100"
            onClick={() => {
              setPreviewLampiran(formData.lampiran_cuti_izin);
              setShowModalLampiran(true);
            }}
          >
            LIHAT LAMPIRAN
          </button>
        </div>
        {formData.status == "MENUNGGU APPROVAL" && (
          <>
            <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
              <label htmlFor="proses" className="form-label">
                Proses
              </label>
              <button className="btn btn-success w-100" onClick={handleSave}>
                SETUJUI
              </button>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
              <label htmlFor="proses" className="form-label">
                Proses
              </label>
              <button className="btn btn-danger w-100" onClick={handleTolak}>
                TOLAK
              </button>
            </div>
          </>
        )}
      </div>
      {showModalLampiran && (
        <div
          className="modal d-block"
          tabIndex="-1"
          role="dialog"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div
            className="modal-dialog modal-dialog-centered modal-xl"
            role="document"
          >
            <div className="modal-content">
              <div className="modal-header">
                <h6 className="modal-title fw-bold">Lampiran Cuti/Izin</h6>
                <button
                  type="button"
                  className="close btn"
                  onClick={() => setShowModalLampiran(false)}
                >
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body text-center mb-3">
                {previewLampiran ? (
                  typeof previewLampiran === "string" ? (
                    <img
                      src={`${FILE_BASE_URL}/${previewLampiran.replace(
                        /\\/g,
                        "/"
                      )}`}
                      alt="Lampiran"
                      style={{
                        width: "100%",
                        maxHeight: "400px",
                        objectFit: "contain",
                      }}
                    />
                  ) : (
                    <img
                      src={URL.createObjectURL(previewLampiran)}
                      alt="Lampiran Preview"
                      style={{
                        maxWidth: "100%",
                        maxHeight: "600px",
                        objectFit: "contain",
                      }}
                    />
                  )
                ) : (
                  <p>Tidak ada lampiran.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

DetailPage.propTypes = {
  detailId: PropTypes.number.isRequired,
  handleBackClick: PropTypes.func.isRequired,
};

export default DetailPage;

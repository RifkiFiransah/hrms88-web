import axios from "axios";
import { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import Swal from "sweetalert2";
import Select from "react-select";

const DetailPage = ({ detailId, handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const FILE_BASE_URL = import.meta.env.VITE_FILE_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan_local = localStorage.getItem("id_karyawan");
  const id_karyawan = [id_karyawan_local];
  const [formData, setFormData] = useState({
    id_karyawan: id_karyawan,
    kegiatan: null,
    lampiran: null,
    status_reimbusment: "MENUNGGU APPROVAL",
    is_deleted: 0,
    nominal: null,
    tanggal: null,
  });
  const [selectedOptionStatusReimbusment, setSelectedOptionStatusReimbusment] =
    useState(null);
  const [showModalLampiran, setShowModalLampiran] = useState(false);
  const [previewLampiran, setPreviewLampiran] = useState(null);

  const fetchReimbusment = async (detailId) => {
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
        `${API_BASE_URL}/reimbusment/${detailId}`,
        {
          headers: { Authorization: token },
        }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setFormData(response.data);
      console.log("Fetched detail data:", response.data);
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
    fetchReimbusment(detailId);
  }, [token, detailId]);

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (id === "lampiran") {
      setFormData((prev) => ({ ...prev, [id]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [id]: value }));
    }
  };

  const handleDeleteRow = async () => {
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
    form.append("status_reimbusment", "DITOLAK");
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

      const response = await axios.put(
        `${API_BASE_URL}/reimbusment/${detailId}`,
        form,
        {
          headers: {
            Authorization: token,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Berhasil",
        text: "Data Reimbusment berhasil diperbaharui",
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
    form.append("status_reimbusment", "DISETUJUI");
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

      const response = await axios.put(
        `${API_BASE_URL}/reimbusment/${detailId}`,
        form,
        {
          headers: {
            Authorization: token,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Berhasil",
        text: "Data Reimbusment berhasil diperbaharui",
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
    <>
      <div className="row">
        <div className="col-lg-12">
          <div className="mb-3">
            <div className="divider text-start fw-bold">
              <div className="divider-text">
                <span className="menu-header-text fs-6">
                  Detail Data Pengajuan Reimbusment Karyawan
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
            untuk kembali ke menu utama Reimbusment Karyawan.
          </div>
        </div>
        <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
          <label htmlFor="tanggal" className="form-label">
            Tanggal
          </label>
          <input
            type="date"
            className="form-control text-uppercase"
            id="tanggal"
            onChange={handleChange}
            value={formData.tanggal || ""}
            readOnly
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
            value={formData.kegiatan || ""}
            readOnly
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
            value={formData.nominal || ""}
            readOnly
          />
        </div>

        <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
          <label htmlFor="kegiatan" className="form-label">
            Status
          </label>
          <input
            type="text"
            className="form-control"
            id="kegiatan"
            placeholder="Kegiatan"
            onChange={handleChange}
            value={formData.status_reimbusment || ""}
            readOnly
          />
        </div>
        <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
          <label htmlFor="tampil" className="form-label">
            Tampilkan Lampiran
          </label>
          <button
            className="btn btn-primary w-100"
            onClick={() => {
              setPreviewLampiran(formData.lampiran);
              setShowModalLampiran(true);
            }}
          >
            LIHAT LAMPIRAN
          </button>
        </div>
        {formData.status_reimbusment === "MENUNGGU APPROVAL" && (
          <>
            <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
              <label htmlFor="proses" className="form-label">
                Proses
              </label>
              <button className="btn btn-primary w-100" onClick={handleSave}>
                SETUJUI
              </button>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
              <label htmlFor="proses" className="form-label">
                Proses
              </label>
              <button
                className="btn btn-danger w-100"
                onClick={handleDeleteRow}
              >
                TOALK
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
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h6 className="modal-title fw-bold">Lampiran Reimbusment</h6>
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
                        maxHeight: "600px",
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

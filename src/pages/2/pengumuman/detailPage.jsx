import axios from "axios";
import { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import Swal from "sweetalert2";

const DetailPage = ({ detailId, handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const FILE_BASE_URL = import.meta.env.VITE_FILE_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan_local = localStorage.getItem("id_karyawan");
  const id_karyawan = [id_karyawan_local];
  const [formData, setFormData] = useState({
    tanggal: null,
    kegiatan: null,
    lampiran: null,
  });
  const [showModalLampiran, setShowModalLampiran] = useState(false);
  const [previewLampiran, setPreviewLampiran] = useState(null);

  const fetchpengumuman = async (detailId) => {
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
        `${API_BASE_URL}/pengumuman/${detailId}`,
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
    fetchpengumuman(detailId);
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
    const result = await Swal.fire({
      title: "Konfirmasi",
      text: `Apakah data Pengumuman akan dihapus?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Hapus",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      await axios.delete(`${API_BASE_URL}/pengumuman/${detailId}`, {
        headers: { Authorization: token },
      });
      Swal.fire({
        title: "Berhasil",
        text: "Data Pengumuman dihapus",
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
    form.append("tanggal", formData.tanggal);
    form.append("kegiatan", formData.kegiatan);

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
        `${API_BASE_URL}/pengumuman/${detailId}`,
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
        text: "Data Pengumuman berhasil diperbaharui",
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
                  Detail Data Pengumuman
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
            untuk kembali ke menu utama Pengumuman.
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
      {showModalLampiran && (
        <div
          className="modal d-block"
          tabIndex="-1"
          role="dialog"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered"
            role="document"
          >
            <div className="modal-content">
              <div className="modal-header">
                <h6 className="modal-title fw-bold">Lampiran Pengumuman</h6>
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
                  <>
                    {typeof previewLampiran === "string" ? (
                      previewLampiran.toLowerCase().endsWith(".pdf") ? (
                        <iframe
                          src={`${FILE_BASE_URL}/${previewLampiran.replace(
                            /\\/g,
                            "/"
                          )}`}
                          width="100%"
                          height="600px"
                          style={{ border: "none" }}
                          title="PDF Lampiran"
                        />
                      ) : (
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
                      )
                    ) : previewLampiran.type === "application/pdf" ? (
                      <iframe
                        src={URL.createObjectURL(previewLampiran)}
                        width="100%"
                        height="600px"
                        style={{ border: "none" }}
                        title="PDF Lampiran Preview"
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
                    )}

                    {/* 🔽 Tombol Download Lampiran */}
                    <div className="mt-3">
                      {typeof previewLampiran === "string" ? (
                        <a
                          href={`${FILE_BASE_URL}/${previewLampiran.replace(
                            /\\/g,
                            "/"
                          )}`}
                          download
                          className="btn btn-success w-100"
                        >
                          DOWNLOAD LAMPIRAN
                        </a>
                      ) : (
                        <a
                          href={URL.createObjectURL(previewLampiran)}
                          download={previewLampiran.name || "lampiran"}
                          className="btn btn-success"
                        >
                          DOWNLOAD LAMPIRAN
                        </a>
                      )}
                    </div>
                  </>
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

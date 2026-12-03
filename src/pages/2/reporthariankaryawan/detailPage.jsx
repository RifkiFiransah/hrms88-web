import { useRef, useState, useMemo, useEffect } from "react";
import PropTypes from "prop-types";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import axios from "axios";
import Swal from "sweetalert2";

const DetailPage = ({ detailId, handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_user = localStorage.getItem("id_user");
  const id_karyawan = localStorage.getItem("id_karyawan");

  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    id_karyawan: id_karyawan,
    kegiatan: null,
    tanggal: today,
    nama: "",
    created_by: id_user,
    updated_by: id_user,
  });

  const quillRef = useRef(null);

  const imageHandler = () => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          const base64 = reader.result;
          const editor = quillRef.current?.getEditor();
          const range = editor?.getSelection();

          if (editor && range) {
            editor.insertEmbed(range.index, "image", base64);
            editor.setSelection(range.index + 1);
          }
        };
        reader.readAsDataURL(file);
      }
    };
  };

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline", "strike"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link", "image"],
          ["clean"],
        ],
        handlers: {
          image: imageHandler,
        },
      },
    }),
    []
  );

  const formats = useMemo(
    () => [
      "header",
      "bold",
      "italic",
      "underline",
      "strike",
      "list",
      "bullet",
      "link",
      "image",
    ],
    []
  );

  const fetchKinerjaById = async (detailId) => {
    let loadingTimeout;
    let loadingShown = false;
    try {
      loadingTimeout = setTimeout(() => {
        loadingShown = true;
        Swal.fire({
          title: "Mohon tunggu...",
          text: "Sedang mengambil data kinerja...",
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });
      }, 1000);

      const response = await axios.get(`${API_BASE_URL}/kinerja/${detailId}`, {
        headers: { Authorization: token },
      });

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      setFormData((prev) => ({
        ...prev,
        kegiatan: response.data.kegiatan,
        nama: response.data.nama,
      }));
    } catch (error) {
      console.error("Gagal mengambil data kinerja:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat mengambil data kinerja",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  useEffect(() => {
    fetchKinerjaById(detailId);
  }, [token, detailId]);

  const handleSave = async () => {
    if (!formData.kegiatan || formData.kegiatan.trim() === "") {
      Swal.fire({
        title: "Peringatan",
        text: "Kegiatan tidak boleh kosong",
        icon: "warning",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    let loadingTimeout;
    let loadingShown = false;

    try {
      loadingTimeout = setTimeout(() => {
        loadingShown = true;
        Swal.fire({
          title: "Mohon tunggu...",
          text: "Sedang menyimpan data...",
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });
      }, 800);

      const response = await axios.put(
        `${API_BASE_URL}/kinerja/${detailId}`,
        formData,
        {
          headers: {
            Authorization: token,
            "Content-Type": "application/json",
          },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Berhasil",
        text: "Data kinerja berhasil disimpan",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      }).then(() => {
        handleBackClick();
      });
    } catch (error) {
      console.error("Gagal menyimpan data kinerja:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menyimpan data kinerja",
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
              Detail Data Laporan Harian Karyawan
            </span>
          </div>
        </div>
      </div>

      <div className="col-12 mb-3">
        Klik{" "}
        <button className="fw-bold btn btn-link p-0" onClick={handleBackClick}>
          disini
        </button>{" "}
        untuk kembali ke menu utama Laporan Harian Karyawan.
      </div>
      <div className="col-lg-12 col-md-12 col-sm-12 mb-3">
        <label htmlFor="nama" className="form-label">
          Karyawan
        </label>
        <input
          type="text"
          className="form-control"
          id="nama"
          placeholder="NAMA KARYAWAN"
          value={formData.nama || ""}
          readOnly
        />
      </div>
      <div className="col-lg-12 col-md-12 col-sm-12 mb-3">
        <label className="form-label">Laporan Harian</label>
        <ReactQuill
          ref={quillRef}
          theme="snow"
          value={formData.kegiatan || ""}
          onChange={(value) => setFormData({ ...formData, kegiatan: value })}
          modules={modules}
          formats={formats}
          placeholder="Tulis sesuatu di sini..."
          style={{ minHeight: "50px" }}
          readOnly={true}
        />
      </div>
    </div>
  );
};

DetailPage.propTypes = {
  detailId: PropTypes.number.isRequired,
  handleBackClick: PropTypes.func.isRequired,
};

export default DetailPage;

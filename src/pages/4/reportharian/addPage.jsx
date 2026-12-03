import { useRef, useState, useMemo, useEffect } from "react";
import PropTypes from "prop-types";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import axios from "axios";
import Swal from "sweetalert2";
// import { useNavigate } from "react-router-dom";

const AddPage = ({ handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_user = localStorage.getItem("id_user");
  const id_karyawan = localStorage.getItem("id_karyawan");
  const id_kantor = localStorage.getItem("id_kantor");

  const [dataAbsensiHariIni, setDataAbsensiHariIni] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  // const navigate = useNavigate();

  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    id_karyawan: id_karyawan,
    kegiatan: null,
    tanggal: today,
    id_kantor: id_kantor,
    created_by: id_user,
    updated_by: id_user,
  });

  // eslint-disable-next-line no-unused-vars
  const [value, setValue] = useState("");
  const quillRef = useRef(null);

  const fetchAbsensiHariIni = async () => {
    const formattedDate = new Date().toISOString().split("T")[0];
    try {
      const res = await axios.get(
        `${API_BASE_URL}/absensi-cek/${id_karyawan}/${formattedDate}`,
        { headers: { Authorization: token } }
      );
      console.log("data absensi hari karyawan", res.data);

      setDataAbsensiHariIni(res.data.data || null);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAbsensiHariIni();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

      await axios.post(`${API_BASE_URL}/kinerja`, formData, {
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
      });

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Berhasil",
        text: "Data kinerja berhasil disimpan",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      }).then(() => {
        // const roleId = localStorage.getItem("id_role");
        // navigate(`/${roleId}/report`, { replace: true });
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
              Tambah Data Report Harian
            </span>
          </div>
        </div>
      </div>

      <div className="col-12 mb-3">
        Klik{" "}
        <button className="fw-bold btn btn-link p-0" onClick={handleBackClick}>
          disini
        </button>{" "}
        untuk kembali ke menu utama Report Harian.
      </div>
      {isLoading ? (
        // Tampilkan Loading Spinner/Pesan saat menunggu API
        <div className="col-12 text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Mengecek status absensi...</p>
        </div>
      ) : dataAbsensiHariIni ? (
        <div className="">
          <div className="col-lg-12 col-md-12 col-sm-12 mb-3">
            <label className="form-label">Report Harian</label>
            <ReactQuill
              ref={quillRef}
              theme="snow"
              value={formData.kegiatan || ""}
              onChange={(value) =>
                setFormData({ ...formData, kegiatan: value })
              }
              modules={modules}
              formats={formats}
              placeholder="Tulis sesuatu di sini..."
              style={{ minHeight: "50px" }}
            />
          </div>
          <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
            <label className="form-label">Proses</label>
            <button className="btn btn-primary w-100" onClick={handleSave}>
              SIMPAN DATA
            </button>
          </div>
        </div>
      ) : (
        <div className="col-lg-12 col-md-12 col-sm-12 mb-3">
          <div className="alert alert-danger text-center">
            Tidak bisa mengisi kinerja harian karena belum melakukan absensi
            masuk.
          </div>
        </div>
      )}
    </div>
  );
};

AddPage.propTypes = {
  handleBackClick: PropTypes.func.isRequired,
};

export default AddPage;

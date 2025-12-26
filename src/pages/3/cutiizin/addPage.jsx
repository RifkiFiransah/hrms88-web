import axios from "axios";
import PropTypes from "prop-types";
// eslint-disable-next-line no-unused-vars
import { useEffect, useState } from "react";
import Select from "react-select";
import Swal from "sweetalert2";
import jsPDF from "jspdf";

const optionCutiIzin = [
  { value: "CUTI", label: "CUTI" },
  { value: "IZIN", label: "IZIN" },
];

const getMinStartDate = () => {
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 3);
  return minDate.toISOString().split("T")[0];
};

const addDays = (dateString, days) => {
  const date = new Date(dateString);
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
};

const formatDateLong = (value) => {
  if (!value) return "................";
  return new Date(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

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

  const minStartDate = getMinStartDate();
  const minEndDate = formData.tanggal_mulai || "";
  const maxEndDate = formData.tanggal_mulai
    ? addDays(formData.tanggal_mulai, 7)
    : "";

  // const handleDownloadTemplate = () => {
  //   const templateUrl = `${API_BASE_URL}/templates/cuti-izin`;
  //   window.open(templateUrl, "_blank", "noopener,noreferrer");
  // };

  const [data, setData] = useState({
    nama_lengkap: "",
    jabatan: "",
    alamat: "",
    nomor_hp: "",
  });

  const fetchProfile = async () => {
    let loadingTimeout;
    let loadingShown = false;
    try {
      loadingTimeout = setTimeout(() => {
        loadingShown = true;
        Swal.fire({
          title: "Mohon tunggu...",
          text: "Sedang memproses data",
          allowOutsideClick: false,
          didOpen: () => Swal.showLoading(),
        });
      }, 1000);

      const response = await axios.get(
        `${API_BASE_URL}/karyawan/${id_karyawan}`,
        { headers: { Authorization: token } }
      );

      if (loadingTimeout) clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      const profile = response.data || {};
      const alamatLengkap = [
        profile.dusun ? `Dusun ${profile.dusun}` : null,
        profile.rw ? `RW. ${profile.rw}` : null,
        profile.rt ? `RT. ${profile.rt}` : null,
        profile.nama_desa_kelurahan
          ? `Desa/Kelurahan ${profile.nama_desa_kelurahan}`
          : null,
        profile.nama_kecamatan
          ? `Kecamatan ${profile.nama_kecamatan}`
          : null,
        profile.nama_kabupaten ? `Kabupaten ${profile.nama_kabupaten}` : null,
        profile.nama_provinsi ? `Provinsi ${profile.nama_provinsi}` : null,
      ]
        .filter(Boolean)
        .join(", ");

      setData({
        nama_lengkap: profile.nama || "-",
        jabatan: profile.nama_unit || "-",
        alamat: alamatLengkap || "-",
        nomor_hp: profile.no_hp || "-",
      });
    } catch (error) {
      console.error("Error fetching data:", error);
      if (loadingTimeout) clearTimeout(loadingTimeout);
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
    fetchProfile(id_karyawan);
    // eslint-disable-next-line
  }, [token, id_karyawan]);

  const handleDownloadTemplate = async () => {
    if (!data?.nama_lengkap) {
      Swal.fire({
        icon: "warning",
        title: "Data belum siap",
        text: "Identitas karyawan belum berhasil dimuat.",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    if (!formData.tanggal_mulai || !formData.tanggal_selesai) {
      Swal.fire({
        icon: "warning",
        title: "Tanggal belum lengkap",
        text: "Isi tanggal mulai dan selesai terlebih dahulu.",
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
          text: "Sedang menyiapkan template",
          allowOutsideClick: false,
          didOpen: () => Swal.showLoading(),
        });
      }, 1000);

      const todayString = new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      const periodeCuti = `${formatDateLong(
        formData.tanggal_mulai
      )} s.d. ${formatDateLong(formData.tanggal_selesai)}`;

      const alasanText =
        formData.alasan?.trim() || ".................................";
      const jenisText =
        formData.jenis === "CUTI"
          ? "Cuti"
          : formData.jenis === "IZIN"
          ? "Izin"
          : "Izin Cuti";

      const paragrafPembuka = `Dengan ini saya menyampaikan keterangan sebagai berikut: ${alasanText}`;
      const paragrafPenutup = `Dengan ini saya bermaksud mengajukan permohonan ${jenisText.toLowerCase()} selama ${periodeCuti}. Demikian surat permohonan ${jenisText.toLowerCase()} ini saya ajukan, kiranya dapat menjadi bahan pertimbangan Direktur PT. Delapan Delapan Logistics. Atas perhatian dan izin yang diberikan saya ucapkan terima kasih.`;

      const doc = new jsPDF("portrait", "mm", "a4");
      const leftMargin = 25;
      const rightMargin = 190;

      doc.setFont("times", "normal");
      doc.setFontSize(12);

      doc.text(`Kuningan, ${todayString}`, rightMargin, 30, { align: "right" });
      doc.text(["Kepada,", "Yth. Direktur PT. Delapan Delapan Logistics", "Di Tempat"], leftMargin, 50);

      doc.setFont("times", "bold");
      doc.text(`Perihal : Permohonan ${jenisText}`, leftMargin, 70);
      doc.setFont("times", "normal");
      doc.text("Lampiran : -", leftMargin, 78);

      doc.text("Dengan hormat,", leftMargin, 95);
      doc.text("Bahwa yang bertanda tangan di bawah ini:", leftMargin, 110);

      const infoLines = (() => {
        const alamatLines = doc
          .splitTextToSize(data.alamat || "-", 110)
          .map((line, index) =>
            index === 0 ? `Alamat      : ${line}` : `              ${line}`
          );

        return [
          `Nama        : ${data.nama_lengkap}`,
          `Jabatan     : ${data.jabatan}`,
          ...alamatLines,
          `No. HP      : ${data.nomor_hp}`,
        ];
      })();

      doc.text(infoLines, leftMargin, 125, { lineHeightFactor: 1.5 });

      doc.text(
        doc.splitTextToSize(paragrafPembuka, 160),
        leftMargin,
        165,
        { lineHeightFactor: 1.5 }
      );
      doc.text(
        doc.splitTextToSize(paragrafPenutup, 160),
        leftMargin,
        doc.lastAutoTable ? doc.lastAutoTable.finalY + 10 : 175,
        { lineHeightFactor: 1.5 }
      );

      doc.text("Hormat saya,", rightMargin - 40, 225, { align: "center" });
      doc.text(data.nama_lengkap, rightMargin - 40, 255, { align: "center" });

      doc.save(
        `Template Pengajuan Cuti - ${data.nama_lengkap || "Karyawan"}.pdf`
      );

      if (loadingTimeout) clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
    } catch (error) {
      console.error("Error generating template:", error);
      if (loadingTimeout) clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Gagal",
        text: "Template tidak dapat dibuat. Coba lagi.",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (id === "lampiran_cuti_izin") {
      setFormData((prev) => ({ ...prev, [id]: files[0] }));
    } else if (id === "tanggal_mulai") {
      if (value && value < minStartDate) {
        Swal.fire({
          icon: "warning",
          title: "Tanggal tidak valid",
          text: "Tanggal mulai minimal 3 hari setelah hari ini.",
        });
        setFormData((prev) => ({
          ...prev,
          tanggal_mulai: minStartDate,
          tanggal_selesai:
            prev.tanggal_selesai && prev.tanggal_selesai < minStartDate
              ? minStartDate
              : prev.tanggal_selesai &&
                prev.tanggal_selesai > addDays(minStartDate, 7)
              ? addDays(minStartDate, 7)
              : prev.tanggal_selesai,
        }));
        return;
      }
      setFormData((prev) => {
        const nextStart = value;
        const nextMaxEnd = addDays(nextStart, 7);
        let nextEnd = prev.tanggal_selesai;

        if (nextEnd && nextEnd < nextStart) nextEnd = nextStart;
        if (nextEnd && nextEnd > nextMaxEnd) nextEnd = nextMaxEnd;

        return {
          ...prev,
          tanggal_mulai: nextStart,
          tanggal_selesai: nextEnd,
        };
      });
    } else if (id === "tanggal_selesai") {
      const startDate = formData.tanggal_mulai || minStartDate;
      const maxDate = addDays(startDate, 7);
      if (value && value < startDate) {
        Swal.fire({
          icon: "warning",
          title: "Tanggal tidak valid",
          text: "Tanggal selesai tidak boleh sebelum tanggal mulai.",
        });
        setFormData((prev) => ({
          ...prev,
          tanggal_selesai: startDate,
        }));
        return;
      }
      if (value && value > maxDate) {
        Swal.fire({
          icon: "warning",
          title: "Tanggal tidak valid",
          text: "Tanggal selesai maksimal 7 hari setelah tanggal mulai.",
        });
        setFormData((prev) => ({
          ...prev,
          tanggal_selesai: maxDate,
        }));
        return;
      }
      setFormData((prev) => ({ ...prev, [id]: value }));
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

    if (
      !formData.tanggal_selesai ||
      formData.tanggal_selesai < formData.tanggal_mulai
    ) {
      Swal.fire({
        icon: "warning",
        title: "Tanggal selesai tidak valid",
        text: "Tanggal selesai tidak boleh sebelum tanggal mulai.",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    if (formData.tanggal_selesai > addDays(formData.tanggal_mulai, 7)) {
      Swal.fire({
        icon: "warning",
        title: "Tanggal selesai terlalu jauh",
        text: "Tanggal selesai maksimal 7 hari setelah tanggal mulai.",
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
        {/* <button
          className="btn btn-outline-primary btn-sm ms-3"
          type="button"
          onClick={handleDownloadTemplate}
        >
          Download Template
        </button> */}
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
          min={minStartDate}
          value={formData.tanggal_mulai || ""}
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
          min={minEndDate}
          max={maxEndDate}
          value={formData.tanggal_selesai || ""}
          onChange={handleChange}
          disabled={!formData.tanggal_mulai}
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
          value={formData.alasan || ""}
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
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="proses" className="form-label">
          Template Pengajuan Cuti
        </label>
        <button
          className="btn btn-secondary w-100"
          onClick={handleDownloadTemplate}
        >
          DOWNLOAD TEMPLATE
        </button>
      </div>
    </div>
  );
};
AddPage.propTypes = {
  handleBackClick: PropTypes.func.isRequired,
};
export default AddPage;

import { useState, useEffect } from "react";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";
import PropTypes from "prop-types";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

const optionTahun = [
  { value: "2025", label: "2025" },
  { value: "2026", label: "2026" },
  { value: "2027", label: "2027" },
  { value: "2028", label: "2028" },
  { value: "2029", label: "2029" },
  { value: "2030", label: "2030" },
];

const optionsBulan = [
  { value: "1", label: "JANUARI" },
  { value: "2", label: "FEBRUARI" },
  { value: "3", label: "MARET" },
  { value: "4", label: "APRIL" },
  { value: "5", label: "MEI" },
  { value: "6", label: "JUNI" },
  { value: "7", label: "JULI" },
  { value: "8", label: "AGUSTUS" },
  { value: "9", label: "SEPTEMBER" },
  { value: "10", label: "OKTOBER" },
  { value: "11", label: "NOVEMBER" },
  { value: "12", label: "DESEMBER" },
];

const TemplatePage = ({ handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_user = localStorage.getItem("id_user");
  const [data, setData] = useState([]);
  const [detailId, setDetailId] = useState(null);
  const [currentView, setCurrentView] = useState("index");
  const [optionsDepartemen, setOptionsDepartemen] = useState([]);
  const [selectedOptionDepartemen, setSelectedOptionDepartemen] =
    useState(null);
  const [optionsUnit, setOptionsUnit] = useState([]);
  const [selectedOptionUnit, setSelectedOptionUnit] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({});
  const [tempFilters, setTempFilters] = useState({
    ...filters,
  });
  const [selectedItems, setSelectedItems] = useState([]);
  const [optionShift, setOptionShift] = useState([]);
  const currentYear = new Date().getFullYear().toString();
  const currentMonth = new Date()
    .toLocaleString("id-ID", { month: "long" })
    .toUpperCase();
  const [selectedTahun, setSelectedTahun] = useState(currentYear);
  const [selectedBulan, setSelectedBulan] = useState(currentMonth);

  const handleDownload = async () => {
    if (!selectedBulan || !selectedTahun) {
      Swal.fire({
        title: "Peringatan",
        text: "Silakan pilih bulan dan tahun terlebih dahulu.",
        icon: "warning",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    try {
      const response = await axios.get(
        `${API_BASE_URL}/absensi-periode/${selectedBulan}/${selectedTahun}`,
        { headers: { Authorization: token } }
      );

      const data = response.data.data; // array karyawan {id_karyawan, nama, histori_absensi: [...]}

      console.log("Data fetched:", data);

      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Absensi Karyawan Masuk");

      // 1. Header
      const headers = ["ID Karyawan", "Nama Lengkap"];
      for (let i = 16; i <= 31; i++) headers.push(i); // bulan sebelumnya
      for (let i = 1; i <= 15; i++) headers.push(i); // bulan ini
      worksheet.addRow(headers);

      // 2. Set kolom lebar
      worksheet.columns = headers.map((h) => ({ width: 15 }));

      // 3. Isi data per karyawan
      data.forEach((karyawan) => {
        const row = [karyawan.id_karyawan, karyawan.nama];

        const dates = [];
        for (let i = 16; i <= 31; i++) dates.push(i);
        for (let i = 1; i <= 15; i++) dates.push(i);

        dates.forEach((tanggal) => {
          const histori = karyawan.histori_absensi.find(
            (h) => parseInt(h.tanggal) === tanggal
          );

          if (histori) {
            const text = histori.absensi_jam_masuk
              ? `${histori.absensi_jam_masuk} (${histori.status_masuk})`
              : histori.status_masuk || "";

            row.push(text);
          } else {
            row.push("");
          }
        });

        const addedRow = worksheet.addRow(row);

        // Apply warna berdasarkan status
        addedRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
          if (colNumber > 2 && cell.value && typeof cell.value === "string") {
            if (cell.value.includes("TEPAT WAKTU")) {
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FF00FF00" }, // hijau
              };
            } else if (cell.value.includes("TELAT")) {
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFFFFF00" }, // kuning
              };
            } else if (cell.value.includes("ALFA")) {
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFFF0000" }, // merah
              };
            } else if (cell.value.includes("CUTI")) {
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FF90EE90" }, // hijau muda
              };
            } else if (cell.value.includes("IZIN")) {
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFADD8E6" }, // biru muda
              };
            }
            // LIBUR tidak diwarnain
          }
        });
      });

      // Tambah worksheet baru untuk pulang
      const worksheetPulang = workbook.addWorksheet("Absensi Karyawan Pulang");
      worksheetPulang.addRow(headers); // header sama
      worksheetPulang.columns = headers.map((h) => ({ width: 15 }));

      data.forEach((karyawan) => {
        const row = [karyawan.id_karyawan, karyawan.nama];

        const dates = [];
        for (let i = 16; i <= 31; i++) dates.push(i);
        for (let i = 1; i <= 15; i++) dates.push(i);

        dates.forEach((tanggal) => {
          const histori = karyawan.histori_absensi.find(
            (h) => parseInt(h.tanggal) === tanggal
          );

          if (histori) {
            const text = histori.absensi_jam_pulang
              ? `${histori.absensi_jam_pulang} (${histori.status_pulang})`
              : histori.status_pulang || "";
            row.push(text);
          } else {
            row.push("");
          }
        });

        const addedRow = worksheetPulang.addRow(row);

        // Apply warna mirip masuk, tapi pakai status_pulang
        // Apply warna berdasarkan status_pulang
        addedRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
          if (colNumber > 2 && cell.value && typeof cell.value === "string") {
            if (cell.value.includes("LEMBUR")) {
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FF00FF00" }, // hijau
              };
            } else if (cell.value.includes("PULANG CEPAT")) {
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFFFFF00" }, // kuning
              };
            } else if (cell.value.includes("BELUM ABSEN PULANG")) {
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFFF0000" }, // merah
              };
            } else if (cell.value.includes("CUTI")) {
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FF90EE90" }, // hijau muda
              };
            } else if (cell.value.includes("IZIN")) {
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFADD8E6" }, // biru muda
              };
            }
            // "PULANG SESUAI JADWAL" atau lainnya biarkan tanpa warna
          }
        });
      });

      // 4. Export
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      saveAs(blob, `ABSENSI_${selectedBulan}_${selectedTahun}.xlsx`);
    } catch (error) {
      console.error("Error fetching data:", error);
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat membuat Excel",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div>
      <div className="row">
        <div className="col-lg-12">
          <div className="mb-3">
            <div className="divider text-start fw-bold">
              <div className="divider-text">
                <span className="menu-header-text fs-6">
                  Template Penggajian Karyawan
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
              onClick={() => handleBackClick()}
            >
              disini
            </button>{" "}
            untuk kembali ke menu Penggajian Karyawan.
          </div>
        </div>
        <div className="col-md-3 col-sm-12 mb-3">
          <label htmlFor="" className="form-label">
            FILTER
          </label>
          <button
            className="btn btn-primary w-100"
            onClick={() => setShowFilters((prev) => !prev)}
          >
            {showFilters ? "SEMBUNYIKAN FILTER" : "TAMPILKAN FILTER"}
          </button>
        </div>

        {showFilters && (
          <>
            <div className="col-lg-12 mb-3">
              <div className="row">
                <div className="col-md-3 mb-3">
                  <label htmlFor="bulan" className="form-label">
                    Pilih Bulan
                  </label>
                  <Select
                    id="bulan"
                    options={optionsBulan}
                    value={optionsBulan.find(
                      (opt) => opt.value === selectedBulan
                    )}
                    onChange={(selectedOption) =>
                      setSelectedBulan(
                        selectedOption ? selectedOption.value : null
                      )
                    }
                    placeholder="Pilih Bulan"
                    isClearable
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label htmlFor="tahun" className="form-label">
                    Pilih Tahun
                  </label>
                  <Select
                    id="tahun"
                    options={optionTahun}
                    value={optionTahun.find(
                      (opt) => opt.value === selectedTahun
                    )}
                    onChange={(selectedOption) =>
                      setSelectedTahun(
                        selectedOption ? selectedOption.value : null
                      )
                    }
                    placeholder="Pilih Tahun"
                    isClearable
                  />
                </div>
                <div className="col-md-3 col-sm-12 mb-3">
                  <label htmlFor="" className="form-label">
                    Proses
                  </label>
                  <button
                    className="btn btn-success w-100"
                    onClick={handleDownload}
                  >
                    DOWNLOAD TEMPLATE
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

TemplatePage.propTypes = {
  handleBackClick: PropTypes.func.isRequired,
};

export default TemplatePage;

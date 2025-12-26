import axios from "axios";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import Select from "react-select";
import Swal from "sweetalert2";
import ExcelJS from "exceljs";
// eslint-disable-next-line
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
  { value: "01", label: "JANUARI" },
  { value: "02", label: "FEBRUARI" },
  { value: "03", label: "MARET" },
  { value: "04", label: "APRIL" },
  { value: "05", label: "MEI" },
  { value: "06", label: "JUNI" },
  { value: "07", label: "JULI" },
  { value: "08", label: "AGUSTUS" },
  { value: "09", label: "SEPTEMBER" },
  { value: "10", label: "OKTOBER" },
  { value: "11", label: "NOVEMBER" },
  { value: "12", label: "DESEMBER" },
];

const AddPage = ({ handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const [selectedFile, setSelectedFile] = useState(null);
  const currentYear = new Date().getFullYear().toString();
  const currentMonth = String(new Date().getMonth() + 1).padStart(2, "0");
  const [selectedTahun, setSelectedTahun] = useState(currentYear);
  const [selectedBulan, setSelectedBulan] = useState(currentMonth);
  // eslint-disable-next-line
  const [dataShift, setDataShift] = useState([]);
  const id_karyawan_local = localStorage.getItem("id_karyawan");

  const fetchshift = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/shift`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setDataShift(response.data);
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
    fetchshift();
    // eslint-disable-next-line
  }, [token]);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleSave = async () => {
    if (!selectedFile) {
      Swal.fire("Gagal", "File belum dipilih!", "error");
      return;
    }

    const workbook = new ExcelJS.Workbook();
    const reader = new FileReader();

    reader.onload = async (e) => {
      try {
        const buffer = e.target.result;
        await workbook.xlsx.load(buffer);

        // ambil sheet ke-3 (index 2)
        const worksheet = workbook.worksheets[2];
        if (!worksheet) {
          Swal.fire("Gagal", "Sheet ke-3 tidak ditemukan!", "error");
          return;
        }

        const finalData = [];

        worksheet.eachRow((row, rowNumber) => {
          if (rowNumber < 3) return;
          const id_karyawan = row.getCell(1).value;
          if (!id_karyawan) return;

          const dataItem = {
            id_karyawan,
            bulan_gaji: selectedBulan,
            tahun_gaji: selectedTahun,
            tanggal_gaji: `${selectedTahun}-${String(selectedBulan).padStart(
              2,
              "0"
            )}-25`,
            created_by: id_karyawan_local,
          };

          const getCellValue = (cell) => {
            if (!cell || cell.value === null) return 0;

            // kalau object formula, ambil hasilnya
            if (typeof cell.value === "object") {
              if (cell.value.result !== undefined) return cell.value.result;
              if (cell.value.sharedFormula !== undefined) return 0;
              return 0;
            }

            // kalau angka langsung return
            if (typeof cell.value === "number") return cell.value;
            // kalau string kosong, ubah ke 0
            if (typeof cell.value === "string" && cell.value.trim() === "")
              return 0;

            return cell.value;
          };

          // kolom IN_1 sampai IN_16 (D = 4 → S = 19)
          for (let i = 1; i <= 16; i++) {
            dataItem[`in_${i}`] = getCellValue(row.getCell(3 + i));
          }

          // kolom OUT_1 sampai OUT_10 (U = 21 → AC = 29)
          for (let i = 1; i <= 10; i++) {
            dataItem[`out_${i}`] = getCellValue(row.getCell(19 + i));
          }

          // total_gaji (AE = 31)
          dataItem.total_gaji = getCellValue(row.getCell(30));

          finalData.push(dataItem);
        });

        if (finalData.length === 0) {
          Swal.fire("Gagal", "Tidak ada data yang terbaca dari file!", "error");
          return;
        }

        console.log("Final Data to be sent:", finalData);

        await axios.post(`${API_BASE_URL}/gaji/bulk`, finalData, {
          headers: { Authorization: token },
        });

        Swal.fire({
          title: "Berhasil",
          text: "Data gaji berhasil ditambahkan",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        }).then(() => {
          handleBackClick();
        });
      } catch (error) {
        console.error("Gagal simpan:", error);
        Swal.fire("Gagal", "Terjadi kesalahan saat menyimpan data", "error");
      }
    };

    reader.readAsArrayBuffer(selectedFile);
  };

  return (
    <div className="row">
      <div className="col-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">
              Tambah Data Penggajian Karyawan
            </span>
          </div>
        </div>
      </div>
      <div className="col-12 mb-3">
        Klik{" "}
        <button className="fw-bold btn btn-link p-0" onClick={handleBackClick}>
          disini
        </button>{" "}
        untuk kembali ke menu utama Penggajian Karyawan.
      </div>
      <div className="col-md-3 mb-3">
        <label htmlFor="bulan" className="form-label">
          Pilih Bulan
        </label>
        <Select
          id="bulan"
          options={optionsBulan}
          value={optionsBulan.find((opt) => opt.value === selectedBulan)}
          onChange={(selectedOption) =>
            setSelectedBulan(selectedOption ? selectedOption.value : null)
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
          value={optionTahun.find((opt) => opt.value === selectedTahun)}
          onChange={(selectedOption) =>
            setSelectedTahun(selectedOption ? selectedOption.value : null)
          }
          placeholder="Pilih Tahun"
          isClearable
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="file_gaji" className="form-label">
          File Penggajian
        </label>
        <input
          type="file"
          className="form-control"
          id="file_gaji"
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

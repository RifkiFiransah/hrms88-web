import axios from "axios";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import Select from "react-select";
import Swal from "sweetalert2";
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
  const [dataShift, setDataShift] = useState([]);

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
      const buffer = e.target.result;
      await workbook.xlsx.load(buffer);
      const worksheet = workbook.worksheets[0];
      const tanggalRow = worksheet.getRow(3);
      const startCol = 7;
      const endCol = 37;
      const finalData = [];
      worksheet.eachRow((row, rowNumber) => {
        if (rowNumber < 4) return;
        const id_karyawan = row.getCell(1).value;
        for (let col = startCol; col <= endCol; col++) {
          let tanggal = tanggalRow.getCell(col).value;
          tanggal = String(tanggal).padStart(2, "0");
          const shiftName = row.getCell(col).value;
          const shiftMatch = dataShift.find((s) => s.nama_shift === shiftName);
          const id_shift = shiftMatch ? shiftMatch.id_shift : 1;
          if (shiftName) {
            finalData.push({
              id_karyawan,
              id_shift,
              tanggal,
              bulan: selectedBulan,
              tahun: selectedTahun,
            });
          }
        }
      });
      try {
        const response = await axios.post(
          `${API_BASE_URL}/jadwal-shift/bulk`,
          finalData,
          {
            headers: { Authorization: token },
          }
        );
        Swal.fire({
          title: "Berhasil",
          text: "Data Jadwal Shift berhasil ditambahkan",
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
      {/* <div className="col-md-3 mb-3">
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
        <label htmlFor="file_jadwal" className="form-label">
          File Jadwal Shift
        </label>
        <input
          type="file"
          className="form-control"
          id="file_jadwal"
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
      </div> */}
    </div>
  );
};
AddPage.propTypes = {
  handleBackClick: PropTypes.func.isRequired,
};
export default AddPage;

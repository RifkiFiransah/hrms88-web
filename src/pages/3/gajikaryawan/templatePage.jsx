// eslint-disable-next-line no-unused-vars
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

const MINUTES_PER_DAY = 24 * 60;

const toMinutes = (timeString) => {
  if (!timeString) return null;
  const [hour, minute] = timeString.split(":").map(Number);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return null;
  return hour * 60 + minute;
};

const TemplatePage = ({ handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  // eslint-disable-next-line no-unused-vars
  const id_user = localStorage.getItem("id_user");
  // eslint-disable-next-line no-unused-vars
  const [data, setData] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [detailId, setDetailId] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [currentView, setCurrentView] = useState("index");
  // eslint-disable-next-line no-unused-vars
  const [optionsGudang, setOptionsGudang] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionGudang, setSelectedOptionGudang] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [optionsUnit, setOptionsUnit] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionUnit, setSelectedOptionUnit] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [showFilters, setShowFilters] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [showGenerate, setShowGenerate] = useState(false);
  const [showReset, setShowReset] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [filters, setFilters] = useState({});
  // eslint-disable-next-line no-unused-vars
  const [tempFilters, setTempFilters] = useState({
    ...filters,
  });
  // eslint-disable-next-line no-unused-vars
  const [selectedItems, setSelectedItems] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [optionShift, setOptionShift] = useState([]);
  const currentYear = new Date().getFullYear().toString();
  // const currentMonth = new Date()
  //   .toLocaleString("id-ID", { month: "long" })
  //   .toUpperCase();
  const currentMonth = String(new Date().getMonth() + 1).padStart(2, "0");

  const [selectedTahun, setSelectedTahun] = useState(currentYear);
  const [selectedBulan, setSelectedBulan] = useState(currentMonth);

  const [dataGaji, setDataGaji] = useState([]);
  const [dataAbsensi, setDataAbsensi] = useState([]);

  // eslint-disable-next-line no-unused-vars
  const dataKomponenGajiTemplate = {
    gaji_pokok: 3000000,
    bonus: 0,
    telat: 0,
    lembur: 0,
    cuti: 0,
    izin: 0,
    total_gaji: 0,
    // Tambahkan id_karyawan dan nama untuk identifikasi
    id_karyawan: null,
    nama: "",
    nama_unit: "",
    nama_gudang: "",
  };

  const handleReset = () => {
    // setDataGaji([]);
    setShowGenerate(false);
    setShowReset(false);
  };

  // eslint-disable-next-line no-unused-vars
  const handleGenerateGaji = async () => {
    setShowGenerate(true);
    setShowReset(true);

    try {
      const response = await axios.get(
        `${API_BASE_URL}/absensi-periode-riwayat/${selectedBulan}/${selectedTahun}`,
        { headers: { Authorization: token } }
      );

      const data = response.data.data;
      console.log("Data Absensi:", data);

      // simpan data absensi dalam object untuk referensi nanti
      let absensiMap = {};

      // 1. Buat array baru untuk menyimpan semua hasil gaji
      const hasilGajiPerKaryawan = data.map((karyawan) => {
        // 2. Buat objek gaji baru (SALINAN non-mutating) untuk karyawan ini

        let gajiKaryawan = {
          ...dataKomponenGajiTemplate, // Gunakan template (atau buat objek baru)
          id_karyawan: karyawan.id_karyawan,
          nama: karyawan.nama,
          nama_unit: karyawan.nama_unit || "",
          nama_gudang: karyawan.nama_gudang || "",
          // Pastikan gaji_pokok didefinisikan untuk setiap karyawan jika diperlukan
          gaji_pokok: 3000000,
        };

        // Validasi gaji pokok karyawan berdasarkan Nama Unit
        if (karyawan.nama_unit === "IT SUPPORT") {
          gajiKaryawan.gaji_pokok = 5000000;
        } else if (karyawan.nama_unit === "Personalia") {
          gajiKaryawan.gaji_pokok = 4000000;
        } else if (karyawan.nama_unit === "Manajer") {
          gajiKaryawan.gaji_pokok = 7000000;
        }

        let totalJamTelat = 0; // Total jam telat (integer)
        let totalMenitLembur = 0; // Total jam lembur (integer)

        const countStatus = {
          "TEPAT WAKTU": 0,
          TELAT: 0,
          ALFA: 0,
          LIBUR: 0,
          CUTI: 0,
          IZIN: 0,
        };

        karyawan.histori_absensi.forEach((h) => {
          // 1. Hitung Status
          if (countStatus[h.status_masuk] !== undefined)
            countStatus[h.status_masuk]++;

          // 2. Hitung Jam Telat (akumulasi)
          if (
            h.status_masuk === "TELAT" &&
            h.absensi_jam_masuk &&
            h.jadwal_jam_masuk
          ) {
            const absensiMasukMenit = toMinutes(h.absensi_jam_masuk);
            const jadwalMasukMenit = toMinutes(h.jadwal_jam_masuk);
            if (absensiMasukMenit !== null && jadwalMasukMenit !== null) {
              let selisihMenit = absensiMasukMenit - jadwalMasukMenit;
              if (selisihMenit < 0) selisihMenit += MINUTES_PER_DAY;
              if (selisihMenit > 0) {
                totalJamTelat += Math.ceil(selisihMenit / 60);
              }
            }
          }

          // 3. Hitung Jam Lembur (akumulasi)
          if (
            h.status_pulang === "LEMBUR" &&
            h.absensi_jam_pulang &&
            h.jadwal_jam_pulang
          ) {
            let absensiPulang = parseInt(
              h.absensi_jam_pulang.split(":")[0],
              10
            );
            let jadwalPulang = parseInt(h.jadwal_jam_pulang.split(":")[0], 10);
            let jadwalMasuk = parseInt(h.jadwal_jam_masuk.split(":")[0], 10);

            if (jadwalPulang < jadwalMasuk) jadwalPulang += 24;
            if (absensiPulang < jadwalMasuk) absensiPulang += 24;

            const selisihJam = absensiPulang - jadwalPulang;

            if (selisihJam > 0) {
              totalMenitLembur += selisihJam * 60;
            }
          }
        }); // END histori_absensi.forEach

        const totalJamLembur = totalMenitLembur / 60;

        // simpan data absensi per karyawan
        absensiMap[karyawan.id_karyawan] = {
          tepat_waktu: countStatus["TEPAT WAKTU"],
          telat: countStatus["TELAT"],
          cuti: countStatus["CUTI"],
          izin: countStatus["IZIN"],
          alfa: countStatus["ALFA"],
          libur: countStatus["LIBUR"],
          total_jam_telat: totalJamTelat,
          total_jam_lembur: Number(totalJamLembur.toFixed(2)),
        };

        // HITUNG BONUS
        if (countStatus["TEPAT WAKTU"] > 25) {
          gajiKaryawan.bonus = 100000;
        } else {
          gajiKaryawan.bonus = 0;
        }

        let potonganPerJam = 10000;
        let potonganMaksimal = 100000;

        const totalPotonganTelat = totalJamTelat * potonganPerJam;

        gajiKaryawan.telat = Math.min(totalPotonganTelat, potonganMaksimal);

        // HITUNG LEMBUR
        let tunjanganPerJam = 10000;
        gajiKaryawan.lembur = totalJamLembur * tunjanganPerJam;

        // HITUNG CUTI - Gunakan countStatus yang sudah dihitung di atas
        gajiKaryawan.cuti = countStatus["CUTI"] * 75000;

        // HITUNG IZIN - Gunakan countStatus yang sudah dihitung di atas
        gajiKaryawan.izin = countStatus["IZIN"] * 50000;

        // Anda bisa tambahkan perhitungan total gaji di sini
        gajiKaryawan.total_gaji =
          gajiKaryawan.gaji_pokok +
          gajiKaryawan.bonus +
          gajiKaryawan.lembur -
          gajiKaryawan.telat -
          gajiKaryawan.cuti -
          gajiKaryawan.izin;
        console.table(
          karyawan.histori_absensi
            .filter((h) => h.status_masuk === "TELAT")
            .map(({ tanggal, jadwal_jam_masuk, absensi_jam_masuk }) => ({
              tanggal,
              jadwal_jam_masuk,
              absensi_jam_masuk,
            }))
        );
        return gajiKaryawan;
      }); // END data.map

      // 3. SET STATE HANYA SEKALI dengan array baru
      setDataGaji(hasilGajiPerKaryawan);
      setDataAbsensi(absensiMap);
      console.log("Hasil Gaji Akhir:", hasilGajiPerKaryawan);
      console.log("Data Absensi Map:", absensiMap);
    } catch (error) {
      console.error("Error fetching data:", error);
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat Generate Gaji",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const handleSave = async () => {
    const finalData = dataGaji.map((gaji) => ({
      // Kolom unik/kunci
      id_karyawan: gaji.id_karyawan,
      bulan_gaji: selectedBulan,
      tahun_gaji: selectedTahun,

      tanggal_gaji: new Date().toISOString().split("T")[0] || 1, // Ambil tanggal hari ini
      created_by: localStorage.getItem("id_user"), // Ambil ID user yang sedang login

      // Kolom Gaji (Contoh mapping ke kolom DB yang benar)
      gaji_pokok: gaji.gaji_pokok,
      gaji_bonus: gaji.bonus, // Jika bonus adalah kolom in_2
      potongan_telat: gaji.telat, // Jika potongan_telat adalah kolom out_1
      gaji_lembur: gaji.lembur, // Jika gaji_lembur adalah kolom in_3

      // Asumsi model Anda memiliki properti total_gaji, yang sudah dihitung di frontend
      total_gaji: gaji.total_gaji,
      potongan_cuti: gaji.cuti,
      potongan_izin: gaji.izin,

      // Anda perlu menambahkan semua kolom IN/OUT lain (in_3, in_4, out_2, etc.) dengan nilai 0
      // agar sesuai dengan 'const keys = Object.keys(dataArray[0]);' di backend.
    }));

    // Periksa apakah data ada
    if (finalData.length === 0) {
      Swal.fire(
        "Peringatan",
        "Data gaji kosong. Silakan generate terlebih dahulu.",
        "warning"
      );
      return;
    }

    try {
      await axios.post(`${API_BASE_URL}/gaji/bulk`, finalData, {
        headers: {
          Authorization: token,
          "Content-Type": "application/json", // Tambahkan header ini jika Anda tidak menggunakan FormData
        },
      });
      Swal.fire({
        title: "Sukses",
        text: "Data gaji berhasil disimpan",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Error saving data:", error);
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menyimpan data",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  // eslint-disable-next-line no-unused-vars
  const handleDownload = async () => {
    const namaBulanIndo = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];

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

    const namaBulan = namaBulanIndo[selectedBulan - 1];

    try {
      const response = await axios.get(
        `${API_BASE_URL}/absensi-periode-riwayat/${selectedBulan}/${selectedTahun}`,
        { headers: { Authorization: token } }
      );

      const data = response.data.data;

      console.log("Data Absensi:", data);

      const workbook = new ExcelJS.Workbook();

      // =============================
      // === Worksheet ABSENSI MASUK ===
      // =============================
      const wsMasuk = workbook.addWorksheet("Absensi Karyawan Masuk");
      const headersMasuk = ["ID Karyawan", "Nama Lengkap"];
      for (let i = 1; i <= 31; i++) headersMasuk.push(i);
      headersMasuk.push(
        "TEPAT WAKTU",
        "TELAT",
        "ALFA",
        "LIBUR",
        "CUTI",
        "IZIN"
      );

      const headerRowMasuk = wsMasuk.addRow(headersMasuk);
      headerRowMasuk.eachCell((cell) => {
        cell.font = { bold: true };
        cell.alignment = { horizontal: "center", vertical: "middle" };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFD9D9D9" },
        };
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      });
      wsMasuk.views = [{ state: "frozen", ySplit: 1, xSplit: 2 }];

      // Isi data absensi masuk
      data.forEach((karyawan) => {
        const row = [karyawan.id_karyawan, karyawan.nama];
        const dates = Array.from({ length: 31 }, (_, i) => i + 1);

        dates.forEach((tanggal) => {
          const histori = karyawan.histori_absensi.find(
            (h) => parseInt(h.tanggal) === tanggal
          );
          if (histori) {
            const text = histori.absensi_jam_masuk
              ? `${histori.absensi_jam_masuk} (${histori.status_masuk})`
              : histori.status_masuk || "";
            row.push(text);
          } else row.push("");
        });

        const countStatus = {
          "TEPAT WAKTU": 0,
          TELAT: 0,
          ALFA: 0,
          LIBUR: 0,
          CUTI: 0,
          IZIN: 0,
        };
        karyawan.histori_absensi.forEach((h) => {
          if (countStatus[h.status_masuk] !== undefined)
            countStatus[h.status_masuk]++;
        });

        row.push(
          countStatus["TEPAT WAKTU"],
          countStatus["TELAT"],
          countStatus["ALFA"],
          countStatus["LIBUR"],
          countStatus["CUTI"],
          countStatus["IZIN"]
        );

        const addedRow = wsMasuk.addRow(row);
        addedRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
          cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" },
          };
          if (colNumber > 2 && typeof cell.value === "string") {
            const v = cell.value;
            if (v.includes("TEPAT WAKTU"))
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FF00FF00" },
              };
            else if (v.includes("TELAT"))
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFFFFF00" },
              };
            else if (v.includes("ALFA"))
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFFF0000" },
              };
            else if (v.includes("LIBUR"))
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFD3D3D3" },
              };
            else if (v.includes("CUTI"))
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FF90EE90" },
              };
            else if (v.includes("IZIN"))
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFADD8E6" },
              };
          }
        });
      });

      // ✅ Auto-fit kolom
      wsMasuk.columns.forEach((col) => {
        let max = 10;
        col.eachCell({ includeEmpty: true }, (cell) => {
          const len = cell.value ? cell.value.toString().length : 0;
          if (len > max) max = len;
        });
        col.width = Math.max(12, max + 2);
      });

      // =============================
      // === Worksheet ABSENSI PULANG ===
      // =============================
      const wsPulang = workbook.addWorksheet("Absensi Karyawan Pulang");
      const headersPulang = ["ID Karyawan", "Nama Lengkap"];
      for (let i = 1; i <= 31; i++) headersPulang.push(i);
      headersPulang.push(
        "PULANG SESUAI JADWAL",
        "LEMBUR",
        "PULANG CEPAT",
        "TIDAK ABSEN PULANG",
        "LIBUR",
        "CUTI",
        "IZIN"
      );

      const headerRowPulang = wsPulang.addRow(headersPulang);
      headerRowPulang.eachCell((cell) => {
        cell.font = { bold: true };
        cell.alignment = { horizontal: "center", vertical: "middle" };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFD9D9D9" },
        };
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      });
      wsPulang.views = [{ state: "frozen", ySplit: 1, xSplit: 2 }];

      data.forEach((karyawan) => {
        const row = [karyawan.id_karyawan, karyawan.nama];
        const dates = Array.from({ length: 31 }, (_, i) => i + 1);

        dates.forEach((tanggal) => {
          const histori = karyawan.histori_absensi.find(
            (h) => parseInt(h.tanggal) === tanggal
          );
          if (histori) {
            const text = histori.absensi_jam_pulang
              ? `${histori.absensi_jam_pulang} (${histori.status_pulang})`
              : histori.status_pulang || "";
            row.push(text);
          } else row.push("");
        });

        const countStatus = {
          "PULANG SESUAI JADWAL": 0,
          LEMBUR: 0,
          "PULANG CEPAT": 0,
          "TIDAK ABSEN PULANG": 0,
          LIBUR: 0,
          CUTI: 0,
          IZIN: 0,
        };

        karyawan.histori_absensi.forEach((h) => {
          let status = h.status_pulang;
          if (status === "BELUM ABSEN PULANG") status = "TIDAK ABSEN PULANG";
          if (countStatus[status] !== undefined) countStatus[status]++;
        });

        row.push(
          countStatus["PULANG SESUAI JADWAL"],
          countStatus["LEMBUR"],
          countStatus["PULANG CEPAT"],
          countStatus["TIDAK ABSEN PULANG"],
          countStatus["LIBUR"],
          countStatus["CUTI"],
          countStatus["IZIN"]
        );

        const addedRow = wsPulang.addRow(row);
        addedRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
          cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" },
          };
          if (colNumber > 2 && typeof cell.value === "string") {
            const v = cell.value.toUpperCase();
            if (v.includes("LEMBUR"))
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FF00FF00" },
              };
            else if (v.includes("PULANG CEPAT"))
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFFFFF00" },
              };
            else if (v.includes("TIDAK ABSEN PULANG"))
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFFF0000" },
              };
            else if (v.includes("LIBUR"))
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFD3D3D3" },
              };
            else if (v.includes("CUTI"))
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FF90EE90" },
              };
            else if (v.includes("IZIN"))
              cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "FFADD8E6" },
              };
          }
        });
      });

      // ✅ Auto-fit kolom
      wsPulang.columns.forEach((col) => {
        let max = 10;
        col.eachCell({ includeEmpty: true }, (cell) => {
          const len = cell.value ? cell.value.toString().length : 0;
          if (len > max) max = len;
        });
        col.width = Math.max(12, max + 2);
      });

      // =============================
      // === Worksheet TEMPLATE PENGGAJIAN ===
      // =============================
      const wsGaji = workbook.addWorksheet("Template Penggajian");

      // Judul
      wsGaji.mergeCells("A1:I1");
      const titleCell = wsGaji.getCell("A1");
      titleCell.value = `Template Penggajian ${namaBulan} ${selectedTahun}`;
      titleCell.font = { bold: true, size: 14 };
      titleCell.alignment = { horizontal: "center", vertical: "middle" };

      // ✅ Header kolom
      const headersGaji = [
        "ID Karyawan",
        "Nama Karyawan",
        "Gudang",
        "Unit",
        "Gaji Pokok",
        "Gaji Bonus",
        "Gaji Lembur",
        "Potongan Telat",
        "Potongan Cuti",
        "Potongan Izin",
        "Total Gaji",
      ];

      const headerRowGaji = wsGaji.addRow(headersGaji);
      headerRowGaji.eachCell((cell) => {
        cell.font = { bold: true };
        cell.alignment = { horizontal: "center", vertical: "middle" };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFD9D9D9" },
        };
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      });

      // Freeze header
      // wsGaji.views = [{ state: "frozen", ySplit: 2, xSplit: 9 }];

      // ✅ Isi data karyawan
      dataGaji.forEach((karyawan) => {
        const row = [
          karyawan.id_karyawan, // A
          karyawan.nama, // B
          karyawan.nama_gudang || "", // C
          karyawan.nama_unit || "", // D
          karyawan.gaji_pokok, // E
          karyawan.bonus, // F
          karyawan.telat, // H
          karyawan.lembur, // G
          karyawan.cuti, // H
          karyawan.izin, // I
          karyawan.total_gaji, // J
        ];

        const addedRow = wsGaji.addRow(row);
        const idx = addedRow.number;

        // // ✅ Formula Total Tunjangan (D sampai R)
        // wsGaji.getCell(`S${idx}`).value = {
        //   formula: `SUM(D${idx}:R${idx})`,
        // };

        // // ✅ Formula Total Potongan (T sampai AB)
        // wsGaji.getCell(`AC${idx}`).value = {
        //   formula: `SUM(T${idx}:AB${idx})`,
        // };

        // // ✅ Formula Total Pendapatan (T - AC)
        // wsGaji.getCell(`AD${idx}`).value = {
        //   formula: `S${idx}-AC${idx}`,
        // };

        // ✅ Format Accounting untuk kolom D sampai J
        for (let col = 4; col <= 11; col++) {
          const cell = wsGaji.getCell(idx, col);
          cell.numFmt = '"Rp "#,##0;[Red]-"Rp "#,##0';
        }

        // ✅ Border
        addedRow.eachCell({ includeEmpty: true }, (cell) => {
          cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" },
          };
        });
      });

      // ✅ Auto-fit kolom biar rapi
      wsGaji.columns.forEach((col, index) => {
        let max = 10;
        col.eachCell({ includeEmpty: true }, (cell) => {
          const len = cell.value ? cell.value.toString().length : 0;
          if (len > max) max = len;
        });

        // Kolom A (index 0) fix width 10
        if (index === 0) {
          col.width = 10;
        } else {
          col.width = Math.max(24, max + 2);
        }
      });
      // Simpan file
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      saveAs(
        blob,
        `Template Penggajian Karyawan ${namaBulan} ${selectedTahun}.xlsx`
      );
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
                  Tambah Data Penggajian Karyawan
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

        {/* {showFilters && ( */}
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
                  value={optionTahun.find((opt) => opt.value === selectedTahun)}
                  onChange={(selectedOption) =>
                    setSelectedTahun(
                      selectedOption ? selectedOption.value : null
                    )
                  }
                  placeholder="Pilih Tahun"
                  isClearable
                />
              </div>
              {showReset ? (
                <div className="col-md-3 col-sm-12 mb-3">
                  <label htmlFor="" className="form-label">
                    Proses
                  </label>
                  <button
                    className="btn btn-danger w-100"
                    onClick={handleReset}
                    // onClick={() => setShowFilters((prev) => !prev)}
                  >
                    RESET
                  </button>
                </div>
              ) : (
                <div className="col-md-3 col-sm-12 mb-3">
                  <label htmlFor="" className="form-label">
                    Proses
                  </label>
                  <button
                    className="btn btn-success w-100"
                    onClick={handleGenerateGaji}
                    // onClick={() => setShowFilters((prev) => !prev)}
                  >
                    GENERATE GAJI
                  </button>
                </div>
              )}
            </div>
          </div>

          {showGenerate && (
            <div className="col-lg-12">
              {/* Tombol Simpan diletakkan di luar loop agar hanya satu tombol */}
              <h4 className="mb-3">Rekapitulasi Gaji Karyawan</h4>
              <div className="d-flex justify-content-end mb-3">
                <button
                  className="btn btn-primary ms-3"
                  onClick={handleSave}
                  disabled={dataGaji.length === 0}
                >
                  <i className="fas fa-save me-2"></i> SIMPAN DATA GAJI (
                  {dataGaji.length} Karyawan)
                </button>
                <button
                  className="btn btn-success ms-3"
                  onClick={handleDownload}
                  disabled={dataGaji.length === 0}
                >
                  <i className="fas fa-save me-2"></i> DOWNLOAD FILE EXCEL
                </button>
              </div>

              {dataGaji.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-bordered table-striped table-hover">
                    <thead className="table-dark">
                      <tr>
                        <th className="text-white text-center">#</th>
                        <th className="text-white">Nama Karyawan</th>
                        {/* Kolom Rekapan Absensi */}
                        <th className="text-center text-white bg-info">
                          Tepat Waktu
                        </th>
                        <th className="text-center text-white bg-warning">
                          Telat
                        </th>
                        <th className="text-center text-white bg-danger">
                          Alfa
                        </th>
                        <th className="text-center text-white bg-secondary">
                          Libur
                        </th>
                        <th className="text-center text-white bg-success">
                          Cuti
                        </th>
                        <th className="text-center text-white bg-primary">
                          Izin
                        </th>
                        <th className="text-center text-white bg-info">
                          Jam Telat
                        </th>
                        <th className="text-center text-white bg-success">
                          Jam Lembur
                        </th>
                        {/* Kolom Gaji */}
                        <th className="text-end text-white">Gaji Pokok</th>
                        <th className="text-end text-white">Bonus</th>
                        <th className="text-end text-white">Potongan Cuti</th>
                        <th className="text-end text-white">Potongan Izin</th>
                        <th className="text-end text-white">Potongan Telat</th>
                        <th className="text-end text-white">
                          Tunjangan Lembur
                        </th>
                        <th className="text-end text-white">
                          Total Gaji Diterima
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* LOOPING DATA GAJI */}
                      {dataGaji.map((gaji, index) => {
                        const absensiDetail =
                          dataAbsensi[gaji.id_karyawan] || {};
                        return (
                          <tr key={gaji.id_karyawan}>
                            <td className="text-center">{index + 1}</td>
                            <td>{gaji.nama}</td>
                            {/* Rekapan Absensi */}
                            <td className="text-center bg-light">
                              <strong>{absensiDetail.tepat_waktu || 0}</strong>
                            </td>
                            <td className="text-center bg-light">
                              {absensiDetail.telat || 0}
                            </td>
                            <td className="text-center bg-light">
                              {absensiDetail.alfa || 0}
                            </td>
                            <td className="text-center bg-light">
                              {absensiDetail.libur || 0}
                            </td>
                            <td className="text-center bg-light">
                              <span className="badge bg-success">
                                {absensiDetail.cuti || 0}
                              </span>
                            </td>
                            <td className="text-center bg-light">
                              <span className="badge bg-primary">
                                {absensiDetail.izin || 0}
                              </span>
                            </td>
                            <td className="text-center bg-light">
                              <strong>
                                {absensiDetail.total_jam_telat || 0} jam
                              </strong>
                            </td>
                            <td className="text-center bg-light">
                              <strong>
                                {absensiDetail.total_jam_lembur || 0} jam
                              </strong>
                            </td>
                            {/* Gaji */}
                            <td className="text-end">
                              {gaji.gaji_pokok.toLocaleString("id-ID")}
                            </td>
                            <td className="text-end text-success">
                              {gaji.bonus.toLocaleString("id-ID")}
                            </td>
                            <td className="text-end text-danger">
                              {gaji.cuti.toLocaleString("id-ID")}
                            </td>
                            <td className="text-end text-danger">
                              {gaji.izin.toLocaleString("id-ID")}
                            </td>
                            <td className="text-end text-danger">
                              {gaji.telat.toLocaleString("id-ID")}
                            </td>
                            <td className="text-end text-primary">
                              {gaji.lembur.toLocaleString("id-ID")}
                            </td>
                            <td className="text-end fw-bold">
                              {gaji.total_gaji.toLocaleString("id-ID")}
                            </td>
                          </tr>
                        );
                      })}
                      <tr>
                        <td
                          colSpan="10"
                          rowSpan="2"
                          className="text-center fw-bold"
                        >
                          <strong>GRAND TOTAL</strong>
                        </td>
                        <td colSpan="" className="text-center fw-bold">
                          TOTAL GAJI POKOK
                        </td>
                        <td colSpan="" className="text-center fw-bold">
                          TOTAL BONUS
                        </td>
                        <td colSpan="" className="text-center fw-bold">
                          TOTAL GAJI CUTI
                        </td>
                        <td colSpan="" className="text-center fw-bold">
                          TOTAL GAJI IZIN
                        </td>
                        <td colSpan="" className="text-center fw-bold">
                          TOTAL GAJI TELAT
                        </td>
                        <td colSpan="" className="text-center fw-bold">
                          TOTAL GAJI LEMBUR
                        </td>
                        <td colSpan="" className="text-center fw-bold">
                          TOTAL GAJI BERSIH
                        </td>
                      </tr>
                      <tr>
                        <td className="text-center fw-bold">
                          {dataGaji
                            .reduce((sum, gaji) => sum + gaji.gaji_pokok, 0)
                            .toLocaleString("id-ID")}
                        </td>
                        <td className="text-center fw-bold">
                          {dataGaji
                            .reduce((sum, gaji) => sum + gaji.bonus, 0)
                            .toLocaleString("id-ID")}
                        </td>
                        <td className="text-center fw-bold">
                          {dataGaji
                            .reduce((sum, gaji) => sum + gaji.cuti, 0)
                            .toLocaleString("id-ID")}
                        </td>
                        <td className="text-center fw-bold">
                          {dataGaji
                            .reduce((sum, gaji) => sum + gaji.izin, 0)
                            .toLocaleString("id-ID")}
                        </td>
                        <td className="text-center fw-bold">
                          {dataGaji
                            .reduce((sum, gaji) => sum + gaji.telat, 0)
                            .toLocaleString("id-ID")}
                        </td>
                        <td className="text-center fw-bold">
                          {dataGaji
                            .reduce((sum, gaji) => sum + gaji.lembur, 0)
                            .toLocaleString("id-ID")}
                        </td>
                        <td className="text-center fw-bold">
                          {dataGaji
                            .reduce((sum, gaji) => sum + gaji.total_gaji, 0)
                            .toLocaleString("id-ID")}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="alert alert-info text-center">
                  Data gaji siap di-generate.
                </div>
              )}
            </div>
          )}
        </>
        {/* )} */}
      </div>
    </div>
  );
};

TemplatePage.propTypes = {
  handleBackClick: PropTypes.func.isRequired,
};

export default TemplatePage;

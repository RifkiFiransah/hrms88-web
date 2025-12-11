import { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import AddPage from "./addPage";
import DetailPage from "./detailPage";
import TemplatePage from "./templatePage";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import DataTable from "react-data-table-component";

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  // eslint-disable-next-line no-unused-vars
  const id_user = localStorage.getItem("id_user");
  const [data, setData] = useState([]);
  const [currentView, setCurrentView] = useState("index");
  const [optionsGudang, setOptionsGudang] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionGudang, setSelectedOptionGudang] = useState(null);
  const [optionsUnit, setOptionsUnit] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionUnit, setSelectedOptionUnit] = useState(null);
  const [optionsKaryawan, setOptionsKaryawan] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionsKaryawan, setSelectedOptionsKaryawan] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [detailData, setDetailData] = useState({
    id_karyawan: null,
    bulan: null,
    tahun: null,
  });
  const [filters, setFilters] = useState({
    id_gudang: [],
    id_unit: [],
    id_karyawan: [],
    bulan: null,
    tahun: null,
  });
  const [tempFilters, setTempFilters] = useState({
    ...filters,
  });

  const [showDownload, setShowDownload] = useState(false);

  const bulanNama = [
    "JANUARI",
    "FEBRUARI",
    "MARET",
    "APRIL",
    "MEI",
    "JUNI",
    "JULI",
    "AGUSTUS",
    "SEPTEMBER",
    "OKTOBER",
    "NOVEMBER",
    "DESEMBER",
  ];

  // const handleAddClick = () => setCurrentView("add");

  const handleTemplateClick = () => setCurrentView("template");

  const handlePageChange = (item) => {
    setDetailData({
      id_gaji: item.id_gaji,
      id_karyawan: item.id_karyawan,
    });
    setCurrentView("detail");
  };

  const handleBackClick = () => {
    setCurrentView("index");
    fetchGajiKaryawan();
  };

  const fetchGudang = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/gudang`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.gudang.map((data) => ({
        value: data.id_gudang,
        label: data.nama_gudang,
      }));
      setOptionsGudang(options);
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

  const fetchUnit = async () => {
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

      // const response = await axios.post(
      //   `${API_BASE_URL}/bagian/by-departemen`,
      //   { id_gudang: id_gudangList }, // dikirim sebagai array di body
      //   {
      //     headers: { Authorization: token },
      //   }
      // );
      const response = await axios.get(
        `${API_BASE_URL}/unit`,
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      const options = response.data.unit.map((data) => ({
        value: data.id_unit,
        label: data.nama_unit,
      }));
      setOptionsUnit(options);
    } catch (error) {
      console.error("Error fetching unit:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data unit",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const fetchKaryawan = async () => {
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

      const response = await axios.post(
        `${API_BASE_URL}/karyawan/filters`,
        {
          id_unit: tempFilters.id_unit || [],
          id_gudang: tempFilters.id_gudang || [],
        },
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      // map response data ke format React Select
      const options = response.data.karyawan.map((karyawan) => ({
        value: karyawan.id_karyawan,
        label: karyawan.nama,
      }));

      setOptionsKaryawan(options);
    } catch (error) {
      console.error("Error fetching data:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data karyawan",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const fetchGajiKaryawan = async () => {
    const now = new Date();
    const bulan =
      tempFilters.bulan || String(now.getMonth() + 1).padStart(2, "0");
    const tahun = tempFilters.tahun || now.getFullYear();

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

      const response = await axios.post(
        `${API_BASE_URL}/gaji/filters`,
        {
          id_unit: tempFilters.id_unit || [],
          id_gudang: tempFilters.id_gudang || [],
          id_karyawan: tempFilters.id_karyawan || [],
          bulan, // pake default bulan di sini
          tahun, // pake default tahun di sini
        },
        { headers: { Authorization: token } }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setData(response.data.data);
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
    fetchGudang();
    fetchGajiKaryawan();
    fetchUnit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (tempFilters.id_gudang?.length > 0) {
      fetchUnit(tempFilters.id_gudang);
    } else {
      setOptionsUnit([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tempFilters.id_gudang]);

  useEffect(() => {
    if (
      tempFilters.id_gudang?.length > 0 ||
      tempFilters.id_unit?.length > 0
    ) {
      fetchKaryawan();
    } else {
      setOptionsKaryawan([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tempFilters.id_unit, tempFilters.id_gudang]);

  useEffect(() => {
    setSelectedOptionsKaryawan([]);
  }, [tempFilters.id_unit]);

  const handleApplyFilter = () => {
    setFilters(tempFilters);
    setShowDownload(true);
  };

  useEffect(() => {
    fetchGajiKaryawan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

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

    if (!filters.bulan || !filters.tahun) {
      Swal.fire({
        title: "Peringatan",
        text: "Silakan pilih bulan dan tahun terlebih dahulu.",
        icon: "warning",
        timer: 2000,
        showConfirmButton: false,
      });
      setShowDownload(false);
      return;
    }

    const namaBulan = namaBulanIndo[filters.bulan - 1];

    try {
      // Ambil data absensi & gaji
      const responseAbsensi = await axios.get(
        `${API_BASE_URL}/absensi-periode-riwayat/${filters.bulan}/${filters.tahun}`,
        { headers: { Authorization: token } }
      );
      const absensiData = responseAbsensi.data.data;
      const dataGaji = data;

      const workbook = new ExcelJS.Workbook();

      // =============================
      // Worksheet ABSENSI MASUK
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

      absensiData.forEach((karyawan) => {
        const row = [karyawan.id_karyawan, karyawan.nama];
        for (let tanggal = 1; tanggal <= 31; tanggal++) {
          const histori = karyawan.histori_absensi.find(
            (h) => parseInt(h.tanggal) === tanggal
          );
          const text = histori?.absensi_jam_masuk
            ? `${histori.absensi_jam_masuk} (${histori.status_masuk})`
            : histori?.status_masuk || "";
          row.push(text);
        }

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

      wsMasuk.columns.forEach((col) => {
        let max = 10;
        col.eachCell({ includeEmpty: true }, (cell) => {
          if (cell.value) max = Math.max(max, cell.value.toString().length);
        });
        col.width = Math.max(12, max + 2);
      });

      // =============================
      // Worksheet ABSENSI PULANG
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

      absensiData.forEach((karyawan) => {
        const row = [karyawan.id_karyawan, karyawan.nama];
        for (let tanggal = 1; tanggal <= 31; tanggal++) {
          const histori = karyawan.histori_absensi.find(
            (h) => parseInt(h.tanggal) === tanggal
          );
          const text = histori?.absensi_jam_pulang
            ? `${histori.absensi_jam_pulang} (${histori.status_pulang})`
            : histori?.status_pulang || "";
          row.push(text);
        }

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
          const status =
            h.status_pulang === "BELUM ABSEN PULANG"
              ? "TIDAK ABSEN PULANG"
              : h.status_pulang;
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
        addedRow.eachCell({ includeEmpty: true }, (cell) => {
          cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" },
          };
        });
      });

      wsPulang.columns.forEach((col) => {
        let max = 10;
        col.eachCell({ includeEmpty: true }, (cell) => {
          if (cell.value) max = Math.max(max, cell.value.toString().length);
        });
        col.width = Math.max(12, max + 2);
      });

      // =============================
      // Worksheet TEMPLATE PENGGAJIAN
      // =============================
      const wsGaji = workbook.addWorksheet("Template Penggajian");

      wsGaji.mergeCells("A1:AE1");
      const titleCell = wsGaji.getCell("A1");
      titleCell.value = `Template Penggajian ${namaBulan} ${filters.tahun}`;
      titleCell.font = { bold: true, size: 14 };
      titleCell.alignment = { horizontal: "center", vertical: "middle" };

      const headersGaji = [
        "ID Karyawan",
        "Nama Karyawan",
        "Unit",
        "Gaji Pokok",
        "T.Loyalitas",
        "T.Jabatan",
        "T.Pendidikan",
        "T.Hunian",
        "T.Masa Kerja",
        "T.Service Motor",
        "T.Transport",
        "T.Kuota",
        "T.Lembur",
        "T.Kelebihan Jam Kerja",
        "Insentif Bulanan",
        "Claim Cuti Bulanan",
        "Driver Delivery",
        "Insentif Marketing",
        "Total Tunjangan",
        "P.Kehadiran",
        "P.Tidak Absen",
        "P.Telat",
        "P.Denda Merokok",
        "P.BPJS Ketenagakerjaan",
        "P.BPJS Kesehatan",
        "P.Kasbon",
        "P.Iuran KSB",
        "P.Problem Case",
        "Total Potongan",
        "Total Pendapatan",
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
      wsGaji.views = [{ state: "frozen", ySplit: 2, xSplit: 3 }];

      dataGaji.forEach((karyawan) => {
        const row = [
          karyawan.id_karyawan,
          karyawan.nama,
          karyawan.nama_unit || "",
          // Tunjangan
          ...Array.from(
            { length: 16 },
            (_, i) => Number(karyawan[`in_${i + 1}`]) || 0
          ),
          // Potongan
          ...Array.from(
            { length: 10 },
            (_, i) => Number(karyawan[`out_${i + 1}`]) || 0
          ),
          // Total Pendapatan (pakai formula)
          0,
        ];

        const addedRow = wsGaji.addRow(row);
        const idx = addedRow.number;

        // Formula
        wsGaji.getCell(`S${idx}`).value = { formula: `SUM(D${idx}:R${idx})` }; // Total Tunjangan
        wsGaji.getCell(`AC${idx}`).value = { formula: `SUM(T${idx}:AB${idx})` }; // Total Potongan
        wsGaji.getCell(`AD${idx}`).value = {
          formula: `S${idx}-AC${idx}`,
        }; // Total Pendapatan

        // Format Rupiah
        for (let col = 4; col <= 30; col++) {
          wsGaji.getCell(idx, col).numFmt = '"Rp "#,##0;[Red]-"Rp "#,##0';
        }

        addedRow.eachCell({ includeEmpty: true }, (cell) => {
          cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" },
          };
        });
      });

      wsGaji.columns.forEach((col, index) => {
        let max = 10;
        col.eachCell({ includeEmpty: true }, (cell) => {
          if (cell.value) max = Math.max(max, cell.value.toString().length);
        });
        col.width = index === 0 ? 10 : Math.max(24, max + 2);
      });

      // =============================
      // Simpan file
      // =============================
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      saveAs(
        blob,
        `Template Penggajian Karyawan ${namaBulan} ${filters.tahun}.xlsx`
      );
    } catch (error) {
      console.error("Error creating Excel:", error);
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat membuat Excel",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  // Fungsi untuk menentukan warna badge
  const getStatusBadge = (status) => {
    let colorClass = "bg-label-secondary"; // Default color

    // Tentukan warna berdasarkan status
    switch (status.toLowerCase()) {
      case "menunggu approval":
        colorClass = "bg-label-warning"; // Kuning untuk Menunggu
        break;
      case "disetujui":
        colorClass = "bg-label-success"; // Hijau untuk Disetujui
        break;
      case "ditolak":
        colorClass = "bg-label-danger"; // Merah untuk Ditolak
        break;
      default:
        colorClass = "bg-label-secondary";
    }

    // Menggunakan span dengan class badge Bootstrap (asumsi Anda menggunakan Bootstrap/template yang mendukung class ini)
    return (
      <span className={`badge ${colorClass} text-uppercase`}>{status}</span>
    );
  };

  // DataTable Columns
  const columns = [
    {
      name: "No",
      selector: (row, index) => index + 1,
      width: "70px",
      center: true,
    },
    {
      name: "Karyawan",
      selector: (row) => row.nama,
      sortable: true,
    },
    {
      name: "Gudang",
      selector: (row) => row.nama_gudang,
      sortable: true,
    },
    {
      name: "Unit",
      selector: (row) => row.nama_unit,
      sortable: true,
    },
    {
      name: "Kantor",
      selector: (row) => row.nama_kantor,
      sortable: true,
    },
    {
      name: "Periode",
      selector: (row) => {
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
        const bulanIndex = parseInt(row.bulan_gaji, 10) - 1;
        const namaBulan = namaBulanIndo[bulanIndex] || "-";
        return `${namaBulan} ${row.tahun_gaji}`;
      },
      sortable: true,
    },
    {
      name: "Sub Total Pemasukan",
      selector: (row) => Number(row.total_pemasukan).toLocaleString("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }),
      sortable: true,
    },
    {
      name: "Sub Total Potongan",
      selector: (row) => Number(row.total_potongan).toLocaleString("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }),
      sortable: true,
    },
    {
      name: "Total Gaji",
      selector: (row) => Number(row.total_gaji).toLocaleString("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }),
      sortable: true,
    },
    {
      name: "Status",
      selector: (row) => row.status_gaji,
      sortable: true,
      cell: (row) => getStatusBadge(row.status_gaji),
    }
  ];

  // Custom styles untuk DataTable
  const customStyles = {
    headRow: {
      style: {
        backgroundColor: "#696cff",
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: "14px",
        borderRadius: "8px 8px 0 0",
      },
    },
    rows: {
      style: {
        fontSize: "13px",
        "&:hover": {
          backgroundColor: "#f5f5f9",
          cursor: "pointer",
        },
      },
      stripedStyle: {
        backgroundColor: "#fafafa",
      },
    },
  };

  const paginationComponentOptions = {
    rowsPerPageText: "Baris per halaman",
    rangeSeparatorText: "dari",
    selectAllRowsItem: true,
    selectAllRowsItemText: "Semua",
  };

  return (
    <div>
      {currentView === "index" && (
        <>
          <div className="row">
            <div className="col-lg-12">
              <div className="mb-3">
                <div className="divider text-start fw-bold">
                  <div className="divider-text">
                    <span className="menu-header-text fs-6">
                      Penggajian Karyawan
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="col-lg-12 mb-3">
              <div className="">
                Klik{" "}
                <button
                  className="fw-bold btn btn-link p-0"
                  onClick={() => handleTemplateClick()}
                >
                  disini
                </button>{" "}
                untuk download template pembuatan Penggajian Karyawan.
              </div>
            </div> */}
            <div className="col-lg-12 mb-3">
              <div className="">
                Klik{" "}
                <button
                  className="fw-bold btn btn-link p-0"
                  onClick={() => handleTemplateClick()}
                >
                  disini
                </button>{" "}
                untuk menambahkan data Penggajian Karyawan.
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
                    {/* Filter Gudang */}
                    <div className="col-md-3 mb-3">
                      <label htmlFor="id_gudang" className="form-label">
                        Pilih Gudang
                      </label>
                      <Select
                        options={optionsGudang}
                        value={optionsGudang.filter((opt) =>
                          tempFilters.id_gudang?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            id_gudang: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                            // reset bagian dan karyawan saat departemen ganti
                            id_unit: [],
                            id_karyawan: [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Gudang"
                      />
                    </div>

                    {/* Filter Unit / Bagian */}
                    <div className="col-md-3 mb-3">
                      <label htmlFor="id_unit" className="form-label">
                        Pilih Unit
                      </label>
                      <Select
                        options={optionsUnit}
                        value={optionsUnit.filter((opt) =>
                          tempFilters.id_unit?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            id_unit: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                            // reset karyawan saat bagian ganti
                            id_karyawan: [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Unit"
                      />
                    </div>

                    {/* Filter Karyawan */}
                    <div className="col-md-3 mb-3">
                      <label htmlFor="id_karyawan" className="form-label">
                        Pilih Karyawan
                      </label>
                      <Select
                        options={optionsKaryawan}
                        value={optionsKaryawan.filter((opt) =>
                          tempFilters.id_karyawan?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            id_karyawan: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Karyawan"
                      />
                    </div>

                    {/* Filter Bulan */}
                    <div className="col-md-3 mb-3">
                      <label htmlFor="bulan" className="form-label">
                        Bulan
                      </label>
                      <select
                        className="form-select"
                        value={tempFilters.bulan || ""}
                        onChange={(e) =>
                          setTempFilters({
                            ...tempFilters,
                            bulan: e.target.value,
                          })
                        }
                      >
                        <option value="">Tampilkan Semua</option>
                        {bulanNama.map((nama, i) => {
                          const valueBulan = (i + 1)
                            .toString()
                            .padStart(2, "0");
                          return (
                            <option key={valueBulan} value={valueBulan}>
                              {nama}
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    {/* Filter Tahun */}
                    <div className="col-md-3 mb-3">
                      <label htmlFor="tahun" className="form-label">
                        Tahun
                      </label>
                      <select
                        className="form-select"
                        value={tempFilters.tahun || ""}
                        onChange={(e) =>
                          setTempFilters({
                            ...tempFilters,
                            tahun: e.target.value,
                          })
                        }
                      >
                        <option value="">Tampilkan Semua</option>
                        {[2025, 2026, 2027, 2028, 2029, 2030].map((tahun) => (
                          <option key={tahun} value={tahun}>
                            {tahun}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Tombol Tampilkan Data */}
                    <div className="col-md-3 col-sm-12 mb-3">
                      <label className="form-label">Proses</label>
                      <button
                        className="btn btn-primary w-100"
                        onClick={handleApplyFilter}
                      >
                        TAMPILKAN DATA
                      </button>
                    </div>

                    {/* Tombol DOWNLOAD EXCEL */}
                    {showDownload && (
                      <div className="col-md-3 col-sm-12 mb-3">
                        <label className="form-label">Proses</label>
                        <button
                          className="btn btn-primary w-100"
                          onClick={handleDownload}
                        >
                          DOWNLOAD EXCEL
                        </button>
                      </div>
                    )}

                    {/* Tombol RESET FILTER */}
                    <div className="col-md-3 col-sm-12 mb-3">
                      <label className="form-label">Proses</label>
                      <button
                        className="btn btn-secondary w-100"
                        onClick={() => {
                          setTempFilters({
                            id_gudang: [],
                            id_unit: [],
                            id_karyawan: [],
                            bulan: "",
                            tahun: "",
                          });
                          setFilters({
                            id_gudang: [],
                            id_unit: [],
                            id_karyawan: [],
                            bulan: "",
                            tahun: "",
                          });
                          setShowDownload(false); // sembunyikan tombol download saat reset
                        }}
                      >
                        RESET FILTER
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
            <div className="col-lg-12">
              <div className="card">
                <div className="card-body">
                  <DataTable
                    columns={columns}
                    data={data}
                    pagination
                    paginationComponentOptions={paginationComponentOptions}
                    customStyles={customStyles}
                    highlightOnHover
                    pointerOnHover
                    responsive
                    striped
                    onRowClicked={handlePageChange}
                    noDataComponent={
                      <div className="text-center py-5">
                        <i className="bx bx-money fs-1 text-muted"></i>
                        <p className="mt-3 text-muted">
                          Tidak ada data penggajian karyawan
                        </p>
                      </div>
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
      {currentView === "detail" && (
        <DetailPage
          detailData={detailData}
          handlePageChange={handlePageChange}
          handleBackClick={handleBackClick}
        />
      )}
      {/* {currentView === "add" && (
        <AddPage
          handlePageChange={handlePageChange}
          handleBackClick={handleBackClick}
        />
      )} */}
      {currentView === "template" && (
        <TemplatePage handleBackClick={handleBackClick} />
      )}
    </div>
  );
};

export default IndexPage;

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import MasukPage from "./masukPage";
import PulangPage from "./pulangPage";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

// 🌟 Komponen Utama
export default function DashboardPage() {
  // 🔐 Konstanta & konfigurasi awal
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan = localStorage.getItem("id_karyawan");
  const id_role = localStorage.getItem("id_role");
  const nama_lengkap = localStorage.getItem("nama_lengkap");

  // 🎯 State Management
  const [currentView, setCurrentView] = useState("index");
  const [, setDataJadwal] = useState(null);
  const [absensiData, setAbsensiData] = useState([]);
  const [currentDate] = useState(new Date());
  const [, setToday] = useState("");

  // 📊 Statistics State
  const [countStatus, setCountStatus] = useState({
    telat: 0,
    izin_cuti: 0,
    tidak_absen: 0,
    tidak_telat: 0,
  });

  // 🏢 Company Statistics State
  const [totalKantor, setTotalKantor] = useState(0);
  const fetchTotalKantor = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/kantor`, {
        headers: { Authorization: token },
      });
      if (response.data && response.data.count) {
        setTotalKantor(response.data.count);
      }
    } catch (error) {
      console.error("Error fetching total kantor:", error);
    }
  };

  const [totalGudang, setTotalGudang] = useState(0);
  const fetchTotalGudang = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/gudang`, {
        headers: { Authorization: token },
      });
      if (response.data && response.data.count) {
        setTotalGudang(response.data.count);
      }
    } catch (error) {
      console.error("Error fetching total gudang:", error);
    }
  };

  const [totalKaryawan, setTotalKaryawan] = useState(0);
  const fetchTotalKaryawan = async () => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/karyawan/filters`,
        {
          id_unit: [],
          id_kantor: [],
        },
        {
          headers: { Authorization: token },
        },
      );
      if (response.data && response.data.count) {
        setTotalKaryawan(response.data.count);
      }
    } catch (error) {
      console.error("Error fetching total karyawan:", error);
    }
  };

  const [countUnit, setCountUnit] = useState(0);
  const fetchCountUnit = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/unit`, {
        headers: { Authorization: token },
      });
      if (response.data && response.data.count) {
        setCountUnit(response.data.count);
      }
    } catch (error) {
      console.error("Error fetching total unit:", error);
    }
  };

  useEffect(() => {
    if (token && id_karyawan) {
      fetchJadwalHariIni();
      fetchAbsensiHariIni();
      fetchTotalKantor();
      fetchTotalGudang();
      fetchTotalKaryawan();
      fetchCountUnit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, id_karyawan]);

  const handlePageMasuk = () => {
    setCurrentView("masuk");
  };

  const handlePagePulang = () => {
    setCurrentView("pulang");
  };

  const handleBackClick = () => {
    setCurrentView("index");
    // fetchDepartemen();
  };

  // Fetch data jadwal
  const fetchJadwalHariIni = async () => {
    let loadingTimeout;
    let loadingShown = false;

    const today = new Date();
    const tanggal = String(today.getDate()).padStart(2, "0");
    const bulan = String(today.getMonth() + 1).padStart(2, "0");
    const tahun = today.getFullYear();

    try {
      loadingTimeout = setTimeout(() => {
        loadingShown = true;
        Swal.fire({
          title: "Mohon tunggu...",
          text: "Sedang memuat jadwal shift",
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });
      }, 1000);

      const response = await axios.get(
        `${API_BASE_URL}/jadwal-shift/${id_karyawan}/${tanggal}/${bulan}/${tahun}`,
        { headers: { Authorization: token } },
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setDataJadwal(response.data.data);
    } catch (error) {
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat memuat jadwal",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const fetchAbsensiHariIni = async () => {
    let loadingTimeout;
    let loadingShown = false;

    try {
      loadingTimeout = setTimeout(() => {
        loadingShown = true;
        Swal.fire({
          title: "Mohon tunggu...",
          text: "Sedang memuat jadwal shift",
          allowOutsideClick: false,
          didOpen: () => Swal.showLoading(),
        });
      }, 1000);

      const formattedDate = new Date().toISOString().split("T")[0];
      await axios.get(
        `${API_BASE_URL}/absensi-cek/${id_karyawan}/${formattedDate}`,
        { headers: { Authorization: token } },
      );
      // Data digunakan untuk validasi absensi
    } catch (error) {
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat memuat jadwal",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    } finally {
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
    }
  };

  // 📅 Initialize data
  const fetchAbsensiBulan = async (date) => {
    let loadingTimeout;
    let loadingShown = false;

    try {
      loadingTimeout = setTimeout(() => {
        loadingShown = true;
        Swal.fire({
          title: "Mohon tunggu...",
          text: "Sedang memuat data absensi bulan ini",
          allowOutsideClick: false,
          didOpen: () => Swal.showLoading(),
        });
      }, 1000);

      const bulan = date.getMonth() + 1; // +1 karena getMonth() 0-based
      const tahun = date.getFullYear();

      const response = await axios.get(
        `${API_BASE_URL}/absensi-bulan/${id_karyawan}/${bulan}/${tahun}`,
        { headers: { Authorization: token } },
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      if (response.data && response.data.data) {
        setAbsensiData(response.data.data); // sesuai state kamu di kalender
      } else {
        setAbsensiData([]);
      }
    } catch (error) {
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat memuat absensi bulan ini",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const hitungStatus = (data) => {
    const hasil = {
      telat: 0,
      izin_cuti: 0,
      tidak_absen: 0,
      tidak_telat: 0,
    };

    data.forEach((item) => {
      const status = item.status.toLowerCase();

      if (status === "telat") {
        hasil.telat++;
      } else if (["izin", "cuti", "cuti/izin"].includes(status)) {
        hasil.izin_cuti++;
      } else if (["tidak absen", "alpha"].includes(status)) {
        hasil.tidak_absen++;
      } else if (["hadir", "tepat waktu"].includes(status)) {
        hasil.tidak_telat++;
      }
    });

    return hasil;
  };

  useEffect(() => {
    if (id_karyawan && token) {
      fetchAbsensiBulan(currentDate);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id_karyawan, token, currentDate]);

  useEffect(() => {
    if (absensiData.length > 0) {
      const hitung = hitungStatus(absensiData);
      setCountStatus(hitung);
    } else {
      setCountStatus({
        telat: 0,
        izin_cuti: 0,
        tidak_absen: 0,
        tidak_telat: 0,
      });
    }
  }, [absensiData]);

  useEffect(() => {
    setToday(getTodayDateID());
  }, []);

  // 📊 Chart Configurations
  const barData = {
    labels: ["Tepat Waktu", "Telat", "Izin/Cuti", "Tidak Hadir"],
    datasets: [
      {
        label: "Jumlah",
        data: [
          countStatus.tidak_telat,
          countStatus.telat,
          countStatus.izin_cuti,
          countStatus.tidak_absen,
        ],
        backgroundColor: ["#28a745", "#ff9800", "#ffc107", "#dc3545"],
        borderRadius: 8,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  // Company Statistics Bar Chart
  const companyBarData = {
    labels: ["Kantor", "Gudang", "Karyawan", "Unit"],
    datasets: [
      {
        label: "Total",
        data: [totalKantor, totalGudang, totalKaryawan, countUnit],
        backgroundColor: ["#696cff", "#03c3ec", "#ff6384", "#ffce56"],
        borderRadius: 8,
      },
    ],
  };

  const companyBarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: function (context) {
            return context.dataset.label + ": " + context.parsed.y;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  const date = new Date();
  const hour = date.getUTCHours() + 7;
  const adjustedHour = hour >= 24 ? hour - 24 : hour;
  const utc = date.getTime() + date.getTimezoneOffset() * 60000;
  const wibTime = new Date(utc + 7 * 60 * 60 * 1000);
  console.log("WIB Time:", wibTime.toLocaleString("id-ID"));
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const months = [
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

  let greeting = "";
  if (adjustedHour < 12) {
    greeting = "Good Morning";
  } else if (adjustedHour < 18) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  const dayName = days[wibTime.getDay()];
  const dateNum = wibTime.getDate();
  const monthName = months[wibTime.getMonth()];
  const year = wibTime.getFullYear();
  const formattedDate = `${dayName}, ${dateNum} ${monthName} ${year}`;

  return (
    <div>
      {currentView === "index" && (
        <>
          <div className="row">
            <div className="col-lg-12 mb-1 order-0">
              <div className="card">
                <div className="d-flex align-items-end row">
                  <div className="col-sm-10">
                    <div className="card-body">
                      <h5 className="card-title text-primary">{greeting},</h5>
                      <h5
                        className="card-title text-primary"
                        style={{ marginTop: "-5px" }}
                      >
                        {nama_lengkap} (
                        <span className="text-warning fw-bold">
                          08:00 - 16:00 WIB
                        </span>
                        )
                      </h5>
                      <h6>{formattedDate}</h6>
                      {/* <h6>{wibTime}</h6> */}
                      <div className="row mt-3">
                        <div className="col-md-3 col-sm-6">
                          <button
                            className="btn btn-primary w-100"
                            onClick={() => handlePageMasuk()}
                          >
                            ABSEN MASUK
                          </button>
                        </div>
                        <div className="col-md-3 col-sm-6 col-12 mt-3 mt-sm-0">
                          <button
                            className="btn btn-danger w-100"
                            onClick={() => handlePagePulang()}
                          >
                            ABSEN PULANG
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu Grid */}
          <div className="d-block d-sm-none mt-4">
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  <div
                    className="overflow-auto"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(8, 90px)", //
                      gridAutoRows: "auto",
                    }}
                  >
                    {[
                      {
                        label: "Profile",
                        icon: "bx bx-user",
                        color: "text-primary",
                        link: "profile",
                      },
                      {
                        label: "Shift",
                        icon: "bx bx-calendar",
                        color: "text-danger",
                        link: "jadwal",
                      },
                      {
                        label: "Absensi",
                        icon: "bx bx-id-card",
                        color: "text-success",
                        link: "absensi",
                      },
                      {
                        label: "Cuti/Izin",
                        icon: "bx bx-user-x",
                        color: "text-warning",
                        link: "cuti-izin",
                      },
                      {
                        label: "Laporan",
                        icon: "bx bx-file",
                        color: "text-info",
                        link: "report",
                      },
                      {
                        label: "Reimbus",
                        icon: "bx bx-wallet",
                        color: "text-danger",
                        link: "reimbusment",
                      },
                      {
                        label: "Slip Gaji",
                        icon: "bx bx-money",
                        color: "text-success",
                        link: "gaji",
                      },
                      {
                        label: "Pengumuman",
                        icon: "bx bx-clipboard",
                        color: "text-primary",
                        link: "pengumuman",
                      },
                      {
                        label: "Kantor",
                        icon: "bx bx-building-house",
                        color: "text-warning",
                        link: "kantor",
                      },
                      {
                        label: "Dept",
                        icon: "fa-solid fa-sitemap",
                        color: "text-info",
                        link: "departemen",
                      },
                      {
                        label: "Unit",
                        icon: "bx bx-cube",
                        color: "text-danger",
                        link: "unit",
                      },
                      {
                        label: "Kelola Shift",
                        icon: "bx bx-alarm",
                        color: "text-success",
                        link: "shift",
                      },
                      {
                        label: "Kelola Jadwal",
                        icon: "bx bx-calendar-check",
                        color: "text-warning",
                        link: "data-jadwal",
                      },
                      {
                        label: "Karyawan",
                        icon: "bx bx-group",
                        color: "text-info",
                        link: "karyawan",
                      },
                      {
                        label: "Logout",
                        icon: "bx bx-log-out",
                        color: "text-dark",
                        link: "logout",
                      },
                    ].map((item, index) => {
                      const path = `/${id_role}/${item.link
                        .toLowerCase()
                        .replace(/\s+/g, "-")
                        .replace(/\//g, "-")}`;

                      const handleClick = (e) => {
                        if (item.label === "Logout") {
                          e.preventDefault();
                          Swal.fire({
                            title: "Yakin ingin logout?",
                            text: "Kamu akan keluar dari aplikasi",
                            icon: "warning",
                            showCancelButton: true,
                            confirmButtonText: "Ya, Logout",
                            cancelButtonText: "Batal",
                          }).then((result) => {
                            if (result.isConfirmed) {
                              localStorage.removeItem("token");
                              localStorage.removeItem("id_bagian");
                              localStorage.removeItem("id_karyawan");
                              localStorage.removeItem("id_role");
                              localStorage.removeItem("id_user");
                              localStorage.removeItem("gudang_latitude");
                              localStorage.removeItem("gudang_longitude");
                              localStorage.removeItem("nama_unit");
                              localStorage.removeItem("nama_gudang");
                              localStorage.removeItem("nama_kantor");
                              localStorage.removeItem("nama_lengkap");
                              window.location.href = "/login";
                            }
                          });
                        }
                      };

                      return (
                        <div
                          key={index}
                          className="text-center my-3"
                          style={{ width: "80px" }}
                        >
                          <a
                            href={path}
                            onClick={handleClick}
                            style={{ textDecoration: "none" }}
                          >
                            <i
                              className={`tf-icons ${item.icon} ${item.color}`}
                              style={{ fontSize: "24px" }}
                            ></i>
                            <div
                              style={{
                                fontSize: "12px",
                                marginTop: "4px",
                                color: "black",
                              }}
                            >
                              {item.label}
                            </div>
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Company Statistics Cards */}
          <div className="row mt-4">
            {/* Total Kantor */}
            <div className="col-6 col-md-3 mb-4">
              <div className="card h-100">
                <div className="card-body p-3">
                  <div
                    className="mb-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: "50px",
                      height: "50px",
                      backgroundColor: "#e7e7ff",
                      color: "#696cff",
                      borderRadius: "10px",
                    }}
                  >
                    <i
                      className="tf-icons bx bx-building-house"
                      style={{ fontSize: "28px" }}
                    ></i>
                  </div>
                  <p className="mb-1 text-muted" style={{ fontSize: "12px" }}>
                    Total Kantor
                  </p>
                  <h4
                    className="card-title mb-0"
                    style={{
                      fontSize: "24px",
                      fontWeight: "bold",
                      color: "#696cff",
                    }}
                  >
                    {totalKantor}
                  </h4>
                </div>
              </div>
            </div>

            {/* Total Gudang */}
            <div className="col-6 col-md-3 mb-4">
              <div className="card h-100">
                <div className="card-body p-3">
                  <div
                    className="mb-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: "50px",
                      height: "50px",
                      backgroundColor: "#d7f5fc",
                      color: "#03c3ec",
                      borderRadius: "10px",
                    }}
                  >
                    <i
                      className="tf-icons bx bx-package"
                      style={{ fontSize: "28px" }}
                    ></i>
                  </div>
                  <p className="mb-1 text-muted" style={{ fontSize: "12px" }}>
                    Total Gudang
                  </p>
                  <h4
                    className="card-title mb-0"
                    style={{
                      fontSize: "24px",
                      fontWeight: "bold",
                      color: "#03c3ec",
                    }}
                  >
                    {totalGudang}
                  </h4>
                </div>
              </div>
            </div>

            {/* Total Karyawan */}
            <div className="col-6 col-md-3 mb-4">
              <div className="card h-100">
                <div className="card-body p-3">
                  <div
                    className="mb-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: "50px",
                      height: "50px",
                      backgroundColor: "#ffe0e6",
                      color: "#ff6384",
                      borderRadius: "10px",
                    }}
                  >
                    <i
                      className="tf-icons bx bx-group"
                      style={{ fontSize: "28px" }}
                    ></i>
                  </div>
                  <p className="mb-1 text-muted" style={{ fontSize: "12px" }}>
                    Total Karyawan
                  </p>
                  <h4
                    className="card-title mb-0"
                    style={{
                      fontSize: "24px",
                      fontWeight: "bold",
                      color: "#ff6384",
                    }}
                  >
                    {totalKaryawan}
                  </h4>
                </div>
              </div>
            </div>

            {/* Total Unit */}
            <div className="col-6 col-md-3 mb-4">
              <div className="card h-100">
                <div className="card-body p-3">
                  <div
                    className="mb-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: "50px",
                      height: "50px",
                      backgroundColor: "#fff4e0",
                      color: "#ffce56",
                      borderRadius: "10px",
                    }}
                  >
                    <i
                      className="tf-icons bx bx-cube"
                      style={{ fontSize: "28px" }}
                    ></i>
                  </div>
                  <p className="mb-1 text-muted" style={{ fontSize: "12px" }}>
                    Total Unit
                  </p>
                  <h4
                    className="card-title mb-0"
                    style={{
                      fontSize: "24px",
                      fontWeight: "bold",
                      color: "#ffce56",
                    }}
                  >
                    {countUnit}
                  </h4>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="row">
            {/* Masuk Tepat Waktu */}
            <div className="col-md-3 col-12 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title mb-3">Masuk Tepat Waktu</h5>
                  <div className="text-center">
                    <div
                      className="d-inline-flex align-items-center justify-content-center mb-3"
                      style={{
                        width: "120px",
                        height: "120px",
                        borderRadius: "50%",
                        background: `conic-gradient(#e9ecef ${countStatus.tidak_telat}%, green ${countStatus.tidak_telat}%)`,
                      }}
                    >
                      <div
                        className="bg-white rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: "100px", height: "100px" }}
                      >
                        <h3 className="mb-0">{countStatus.tidak_telat}</h3>
                      </div>
                    </div>
                    <p className="text-muted small">
                      Performa kehadiran bulan ini
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Masuk Tidak Tepat Waktu */}
            <div className="col-md-3 col-12 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title mb-3">Masuk Telat</h5>
                  <div className="text-center">
                    <div
                      className="d-inline-flex align-items-center justify-content-center mb-3"
                      style={{
                        width: "120px",
                        height: "120px",
                        borderRadius: "50%",
                        background: `conic-gradient(#e9ecef ${countStatus.telat}%, orange ${countStatus.telat}%)`,
                      }}
                    >
                      <div
                        className="bg-white rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: "100px", height: "100px" }}
                      >
                        <h3 className="mb-0">{countStatus.telat}</h3>
                      </div>
                    </div>
                    <p className="text-muted small">
                      Performa kehadiran bulan ini
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Izin / Cuti */}
            <div className="col-md-3 col-12 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title mb-3">Izin / Cuti</h5>
                  <div className="text-center">
                    <div
                      className="d-inline-flex align-items-center justify-content-center mb-3"
                      style={{
                        width: "120px",
                        height: "120px",
                        borderRadius: "50%",
                        background: `conic-gradient(#e9ecef ${countStatus.izin_cuti}%, purple ${countStatus.izin_cuti}%)`,
                      }}
                    >
                      <div
                        className="bg-white rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: "100px", height: "100px" }}
                      >
                        <h3 className="mb-0">{countStatus.izin_cuti}</h3>
                      </div>
                    </div>
                    <p className="text-muted small">
                      Performa kehadiran bulan ini
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tidak Masuk */}
            <div className="col-md-3 col-12 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title mb-3">Tidak Masuk</h5>
                  <div className="text-center">
                    <div
                      className="d-inline-flex align-items-center justify-content-center mb-3"
                      style={{
                        width: "120px",
                        height: "120px",
                        borderRadius: "50%",
                        background: `conic-gradient(#e9ecef ${countStatus.tidak_absen}%, red ${countStatus.tidak_absen}%)`,
                      }}
                    >
                      <div
                        className="bg-white rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: "100px", height: "100px" }}
                      >
                        <h3 className="mb-0">{countStatus.tidak_absen}</h3>
                      </div>
                    </div>
                    <p className="text-muted small">
                      Performa kehadiran bulan ini
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bar Charts */}
          <div className="row">
            {/* Statistik Kehadiran */}
            <div className="col-md-6 col-12 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title mb-3">
                    Statistik Kehadiran Bulan Ini
                  </h5>
                  <div style={{ height: "300px" }}>
                    <Bar data={barData} options={barOptions} />
                  </div>
                </div>
              </div>
            </div>

            {/* Statistik Company */}
            <div className="col-md-6 col-12 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title mb-3">Statistik Data Perusahaan</h5>
                  <div style={{ height: "300px" }}>
                    <Bar data={companyBarData} options={companyBarOptions} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
      {currentView === "masuk" && (
        <MasukPage handleBackClick={handleBackClick} />
      )}
      {currentView === "pulang" && (
        <PulangPage handleBackClick={handleBackClick} />
      )}
    </div>
  );
}

function getTodayDateID() {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const year = today.getFullYear();
  return `${day}/${month}/${year}`;
}

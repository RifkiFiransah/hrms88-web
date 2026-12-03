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
  const nama_unit = localStorage.getItem("nama_unit");
  const nama_lengkap = localStorage.getItem("nama_lengkap");

  // 🎯 State Management
  const [currentView, setCurrentView] = useState("index");
  const [dataJadwal, setDataJadwal] = useState(null);
  const [absensiData, setAbsensiData] = useState([]);
  const [currentDate] = useState(new Date());
  const [today, setToday] = useState("");
  // const [currentTime, setCurrentTime] = useState("");
  const [serverOffset, setServerOffset] = useState(null);
  const [serverTime, setServerTime] = useState(null);

  // 📊 Statistics State
  const [countStatus, setCountStatus] = useState({
    telat: 0,
    izin_cuti: 0,
    tidak_absen: 0,
    tidak_telat: 0,
  });

  const [kantorList, setKantorList] = useState([]);
  const [kantorTimes, setKantorTimes] = useState([]);

  const solarTimeFormatter = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  });

  const kantorTimezoneMap = {
    "KANCAB DEPOK": { tz: "Asia/Jakarta", label: "WIB (UTC+7)" },
    "KANCAB BEKASI": { tz: "Asia/Jakarta", label: "WIB (UTC+7)" },
    "KANCAB BOGOR 60": { tz: "Asia/Jakarta", label: "WIB (UTC+7)" },
    "KANCAB SUMEDANG": { tz: "Asia/Jakarta", label: "WIB (UTC+7)" },
    "KANCAB KARAWANG 61": { tz: "Asia/Jakarta", label: "WIB (UTC+7)" },
    "KANTOR PUSAT": { tz: "Asia/Jakarta", label: "WIB (UTC+7)" },
    "KANCAB CIANJUR": { tz: "Asia/Jakarta", label: "WIB (UTC+7)" },
    "KANCAB BANDUNG": { tz: "Asia/Jakarta", label: "WIB (UTC+7)" },
    "KANCAB TANGERANG": { tz: "Asia/Jakarta", label: "WIB (UTC+7)" },
    "KANCAB CIREBON": { tz: "Asia/Jakarta", label: "WIB (UTC+7)" },
  };

  const kantorSolarMap = {
    "KANCAB DEPOK": 106.82,
    "KANCAB BEKASI": 106.97,
    "KANCAB BOGOR 60": 106.8,
    "KANCAB SUMEDANG": 107.92,
    "KANCAB KARAWANG 61": 107.3,
    "KANTOR PUSAT": 108.48,
    "KANCAB CIANJUR": 107.14,
    "KANCAB BANDUNG": 107.62,
    "KANCAB TANGERANG": 106.63,
    "KANCAB CIREBON": 108.56,
  };

  const calculateSolarTime = (reference, longitude) => {
    if (!Number.isFinite(longitude)) return null;
    const baseMillis = reference.getTime();
    const offsetMinutes = (longitude - 105) * 4;
    return solarTimeFormatter.format(
      new Date(baseMillis + offsetMinutes * 60_000),
    );
  };

  const formatSolarOffset = (longitude) => {
    if (!Number.isFinite(longitude)) return null;
    const minutes = Math.round((longitude - 105) * 4);
    const sign = minutes === 0 ? "" : minutes > 0 ? "+" : "−";
    return `${sign}${Math.abs(minutes)} menit`;
  };

  const getServerNow = () =>
    serverOffset === null ? new Date() : new Date(Date.now() + serverOffset);

  // const getSolarTimeWib = (reference, longitude) => {
  //   const offsetMinutes = (longitude - 105) * 4;
  //   const localMillis = referenceUtcMillis + offsetMinutes * 60_000;
  // return solarTimeFormatter.format(new Date(localMillis));
  // };
  const refreshKantorTimes = (list, reference) => {
    const now = reference || getServerNow();
    const formatterCache = {};
    const updated = list.map((item) => {
      const name = (item.nama_kantor || item.nama || "").toUpperCase();
      const meta = kantorTimezoneMap[name] || {
        tz: "Asia/Jakarta",
        label: "WIB (UTC+7)",
      };
      if (!formatterCache[meta.tz]) {
        formatterCache[meta.tz] = new Intl.DateTimeFormat("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          // second: "2-digit",
          timeZone: meta.tz,
        });
      }
      return {
        name: item.nama_kantor || item.nama || "-",
        label: meta.label,
        longitude: kantorSolarMap[name] ?? null,
        time: formatterCache[meta.tz].format(now),
        solar: calculateSolarTime(now, kantorSolarMap[name]),
        offset: formatSolarOffset(kantorSolarMap[name]),
      };
    });
    setKantorTimes(updated);
  };

  const fetchTotalKantor = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/kantor`, {
        headers: { Authorization: token },
      });
      if (response.data) {
        const items = response.data.data || response.data.kantor || [];
        if (response.data.count) setTotalKantor(response.data.count);
        setKantorList(items);
        refreshKantorTimes(items);
      }
    } catch (error) {
      console.error("Error fetching total kantor:", error);
    }
  };

  useEffect(() => {
    const fetchServerTime = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/server-time`, {
          headers: { Authorization: token },
        });
        const epochMillis = res.data?.epochMillis;
        if (Number.isFinite(epochMillis)) {
          const offset = epochMillis - Date.now();
          setServerOffset(offset);
          setServerTime(new Date(Date.now() + offset));
        }
      } catch (err) {
        console.error("Gagal sinkronisasi waktu server:", err);
      }
    };

    if (token) {
      fetchServerTime();
      const refresh = setInterval(fetchServerTime, 60_000);
      return () => clearInterval(refresh);
    }
  }, [API_BASE_URL, token]);

  useEffect(() => {
    if (serverOffset === null) return;
    const tick = setInterval(() => {
      setServerTime(new Date(Date.now() + serverOffset));
    }, 1_000);
    return () => clearInterval(tick);
  }, [serverOffset]);

  // 🏢 Company Statistics State
  const [totalKantor, setTotalKantor] = useState(0);
  // const fetchTotalKantor = async () => {
  //   try {
  //     const response = await axios.get(`${API_BASE_URL}/kantor`, {
  //       headers: { Authorization: token },
  //     });
  //     if (response.data && response.data.count) {
  //       setTotalKantor(response.data.count);
  //     }
  //   } catch (error) {
  //     console.error("Error fetching total kantor:", error);
  //   }
  // };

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
    setToday(getTodayDateID());
  }, []);

  useEffect(() => {
    if (serverOffset === null) return;
    const tick = setInterval(() => {
      const current = new Date(Date.now() + serverOffset);
      setServerTime(current);
      if (kantorList.length) refreshKantorTimes(kantorList, current);
    }, 1_000);
    return () => clearInterval(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serverOffset, kantorList]);

  // useEffect(() => {
  //   const updateTime = () => {
  //     const formatter = new Intl.DateTimeFormat("id-ID", {
  //       hour: "2-digit",
  //       minute: "2-digit",
  //       second: "2-digit",
  //       timeZone: "Asia/Jakarta",
  //     });
  //     setCurrentTime(formatter.format(new Date()));
  //   };

  //   updateTime();
  //   const interval = setInterval(updateTime, 1000);
  //   return () => clearInterval(interval);
  // }, []);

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

  return (
    <div>
      {currentView === "index" && (
        <>
          <div className="row">
            <div className="col-lg-12 mb-1 order-0">
              <div className="card">
                <div className="d-flex align-items-end row">
                  <div className="col-sm-9">
                    <div className="card-body">
                      <h5 className="card-title text-primary">
                        Good Afternoon,
                      </h5>
                      <h5
                        className="card-title text-primary"
                        style={{ marginTop: "-5px" }}
                      >
                        {nama_lengkap} ({nama_unit})
                      </h5>
                      <h6>
                        {today} ({dataJadwal?.jam_masuk} -{" "}
                        {dataJadwal?.jam_pulang} WIB)
                      </h6>
                      <p className="text-muted fs-5 mb-0">
                        Seluruh waktu ditampilkan dalam zona waktu WIB (UTC+7).
                      </p>
                      <p className="text-muted fs-5 mb-3">
                        Waktu saat ini (WIB):{" "}
                        <strong className="text-success">
                          {serverTime
                            ? serverTime.toLocaleString("id-ID", {
                                timeZone: "Asia/Jakarta",
                              })
                            : "Sinkronisasi waktu..."}
                        </strong>
                      </p>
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
                  <div className="col-sm-2 text-end pb-3 ms-auto pe-10">
                    <img
                      src="/assets/img/illustrations/fkom-uniku.png"
                      alt="Profile"
                      className="text-end"
                      style={{ maxWidth: "100%", height: "auto" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-4">
            <div className="col-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="card-title mb-0">
                    Waktu Aktual Wilayah Kantor (berdasarkan zona waktu)
                  </h5>
                  <small className="text-muted">
                    Data waktu tersinkron dengan server, manipulasi jam
                    perangkat tidak berpengaruh.
                  </small>
                </div>
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table mb-0">
                      <thead className="table-light">
                        <tr>
                          <th style={{ width: "4rem" }}>No</th>
                          <th>Nama Kantor</th>
                          <th>Bujur (°BT)</th>
                          <th>Waktu Saat Ini</th>
                          <th>Waktu Matahari Lokal*</th>
                          <th>Selisih Waktu</th>
                        </tr>
                      </thead>
                      <tbody>
                        {kantorTimes.length ? (
                          kantorTimes.map((row, idx) => (
                            <tr key={row.name}>
                              <td>{idx + 1}</td>
                              <td>{row.name}</td>
                              <td>
                                {row.longitude ? row.longitude.toFixed(2) : "-"}
                              </td>
                              <td>{row.time}</td>
                              <td>{row.offset || "-"}</td>
                              <td>{row.solar || "-"}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={4} className="text-center py-4">
                              Data kantor belum tersedia.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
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

          {/* Charts Section */}
          <div className="row mt-4">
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

import { React, useEffect, useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import MasukPage from "./masukPage";
import PulangPage from "./pulangPage";

// 🌟 Komponen Utama
export default function DashboardPage() {
  // 🔐 Konstanta & konfigurasi awal
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const FILE_BASE_URL = import.meta.env.VITE_FILE_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan = localStorage.getItem("id_karyawan");
  const id_role = localStorage.getItem("id_role");
  const nama_lengkap = localStorage.getItem("nama_lengkap");
  const [currentView, setCurrentView] = useState("index");
  const [time, setTime] = useState(new Date());
  const [dataJadwal, setDataJadwal] = useState(null);
  const [dataPengumuman, setDataPengumuman] = useState(null);
  const [dataAbsensiHariIni, setDataAbsensiHariIni] = useState(null);
  const [absensiData, setAbsensiData] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [countStatus, setCountStatus] = useState({
    telat: 0,
    izin_cuti: 0,
    tidak_absen: 0,
    tidak_telat: 0,
  });
  const [today, setToday] = useState("");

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
        { headers: { Authorization: token } }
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
      const response = await axios.get(
        `${API_BASE_URL}/absensi-cek/${id_karyawan}/${formattedDate}`,
        { headers: { Authorization: token } }
      );
      if (response.data && response.data.data) {
        setDataAbsensiHariIni(response.data.data);
      } else {
        setDataAbsensiHariIni(null);
      }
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

  // Fetch data pengumuman
  // const fetchPengumuman = async () => {
  //   let loadingTimeout;
  //   let loadingShown = false;

  //   try {
  //     loadingTimeout = setTimeout(() => {
  //       loadingShown = true;
  //       Swal.fire({
  //         title: "Mohon tunggu...",
  //         text: "Sedang memuat pengumuman",
  //         allowOutsideClick: false,
  //         didOpen: () => {
  //           Swal.showLoading();
  //         },
  //       });
  //     }, 1000);

  //     const response = await axios.get(
  //       `${API_BASE_URL}/pengumuman/get6latest`,
  //       { headers: { Authorization: token } }
  //     );

  //     clearTimeout(loadingTimeout);
  //     if (loadingShown && Swal.isVisible()) Swal.close();
  //     setDataPengumuman(response.data);
  //     console.log(response.data);
  //   } catch (error) {
  //     clearTimeout(loadingTimeout);
  //     if (loadingShown && Swal.isVisible()) Swal.close();
  //     Swal.fire({
  //       title: "Gagal",
  //       text: "Terjadi kesalahan saat memuat pengumuman",
  //       icon: "error",
  //       timer: 2000,
  //       showConfirmButton: false,
  //     });
  //   }
  // };

  // Ambil jadwal saat login
  useEffect(() => {
    if (token && id_karyawan) {
      fetchJadwalHariIni();
      fetchAbsensiHariIni();
      // fetchPengumuman();
    }
  }, [token, id_karyawan]);

  // Update jam setiap detik
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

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
        { headers: { Authorization: token } }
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
  }, [id_karyawan, token, currentDate]);

  useEffect(() => {
    if (absensiData.length > 0) {
      const hitung = hitungStatus(absensiData);
      setCountStatus(hitung);
      console.log(hitung);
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

  return (
    <div>
      {currentView === "index" && (
        <>
          <div className="row">
            <div className="col-lg-12 mb-4 order-0">
              <div className="card">
                <div className="d-flex align-items-end row">
                  <div className="col-sm-10">
                    <div className="card-body">
                      <h5 className="card-title text-primary">
                        Good Afternoon,
                      </h5>
                      <h5
                        className="card-title text-primary"
                        style={{ marginTop: "-5px" }}
                      >
                        {nama_lengkap}
                      </h5>
                      <h6>
                        {today} ({dataJadwal?.jam_masuk} -{" "}
                        {dataJadwal?.jam_pulang} WIB)
                      </h6>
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
                  <div className="col-sm-2 text-center">
                    {/* <div className="card-body pb-0 px-0 px-md-4">
                      <img
                        aria-label="dsahboard icon image"
                        src="/assets/img/illustrations/joni5.png"
                        height="180px"
                        alt="View Badge User"
                        data-app-dark-img="illustrations/joni5.png"
                        data-app-light-img="illustrations/joni5.png"
                      />
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="row d-block d-md-block">
            <div className="col-12 col-md-12 col-lg-12">
              <div className="card">
                <div className="card-body">
                  <div
                    className="d-flex flex-nowrap hide-scrollbar"
                    style={{
                      overflowX: "auto", // scroll horizontal tetap jalan
                      scrollbarWidth: "none", // Firefox
                      msOverflowStyle: "none", // IE 10+
                    }}
                  >
                    {dataPengumuman && dataPengumuman.length > 0 ? (
                      dataPengumuman.map((item) => (
                        <div
                          key={item.id_pengumuman}
                          style={{
                            minWidth: "350px", // lebar minimum tiap slide
                            marginRight: "12px", // jarak antar card
                            cursor: "pointer",
                          }}
                          onClick={async () => {
                            try {
                              const response = await fetch(
                                `${FILE_BASE_URL}/${item.lampiran.replace(
                                  /\\/g,
                                  "/"
                                )}`,
                                {
                                  headers: { Authorization: token }, // hapus kalau file publik
                                }
                              );

                              if (!response.ok)
                                throw new Error("Gagal fetch file");

                              const blob = await response.blob();
                              const url = window.URL.createObjectURL(blob);

                              const link = document.createElement("a");
                              link.href = url;
                              link.download = item.lampiran.split("/").pop(); // nama file asli
                              document.body.appendChild(link);
                              link.click();

                              // bersihkan
                              document.body.removeChild(link);
                              window.URL.revokeObjectURL(url);
                            } catch (err) {
                              console.error("Gagal download lampiran:", err);
                              Swal.fire({
                                title: "Gagal",
                                text: "Tidak bisa mengunduh lampiran",
                                icon: "error",
                                timer: 2000,
                                showConfirmButton: false,
                              });
                            }
                          }}
                        >
                          <div
                            className="card d-flex flex-column justify-content-start align-items-start text-start"
                            style={{
                              backgroundImage:
                                "url('/assets/img/illustrations/banner.png')",
                              backgroundSize: "100% 100%",
                              backgroundRepeat: "no-repeat",
                              backgroundPosition: "center",
                              height: "150px",
                              borderRadius: "12px",
                              width: "350px",
                              overflow: "hidden",
                              color: "white",
                              padding: "10px",
                              paddingLeft: "30%",
                            }}
                          >
                            <div
                              className="fw-bold"
                              style={{ marginBottom: "4px" }}
                            >
                              Pengumuman
                            </div>
                            <div style={{ fontSize: "12px" }}>
                              {new Date(item.tanggal).toLocaleDateString(
                                "id-ID",
                                {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                }
                              )}
                            </div>
                            <div style={{ fontSize: "12px" }}>
                              {item.kegiatan}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted">Tidak ada pengumuman</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div> */}
          <div className="d-block d-sm-none mt-4">
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  <div
                    className="overflow-auto"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(10, 90px)", //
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
                        color: "text-danger",
                        link: "pengumuman",
                      },
                      {
                        label: "Absensi Karyawan",
                        icon: "bx bx-id-card",
                        color: "text-primary",
                        link: "absensi-karyawan",
                      },
                      {
                        label: "Cuti/Izin Karyawan",
                        icon: "bx bx-user-x",
                        color: "text-warning",
                        link: "cuti-izin-karyawan",
                      },
                      {
                        label: "Laporan Karyawan",
                        icon: "bx bx-file",
                        color: "text-info",
                        link: "report-karyawan",
                      },
                      {
                        label: "Reimbus Karyawan",
                        icon: "bx bx-wallet",
                        color: "text-danger",
                        link: "reimbusment-karyawan",
                      },
                      {
                        label: "Penggajian",
                        icon: "bx bx-money",
                        color: "text-success",
                        link: "gaji",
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
                              localStorage.removeItem("kantor_latitude");
                              localStorage.removeItem("kantor_longitude");
                              localStorage.removeItem("nama_bagian");
                              localStorage.removeItem("nama_departemen");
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
          <div className="row mt-4">
            {/* Masuk Tepat Waktu */}
            <div className="col-6 col-md-3 mb-4">
              <div className="card h-100">
                <div className="card-body p-3">
                  <div
                    className="mb-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: "40px",
                      height: "40px",
                      backgroundColor: "#d4edda",
                      color: "#155724",
                      borderRadius: "8px",
                    }}
                  >
                    <i
                      className="tf-icons bx bx-calendar-check"
                      style={{ fontSize: "24px" }}
                    ></i>
                  </div>
                  <p className="mb-1" style={{ fontSize: "12px" }}>
                    Masuk Tepat Waktu
                  </p>
                  <h6
                    className="card-title mb-2"
                    style={{ fontSize: "16px", fontWeight: "bold" }}
                  >
                    {countStatus.tidak_telat}
                  </h6>
                </div>
              </div>
            </div>

            {/* Masuk Telat */}
            <div className="col-6 col-md-3 mb-4">
              <div className="card h-100">
                <div className="card-body p-3">
                  <div
                    className="mb-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: "40px",
                      height: "40px",
                      backgroundColor: "#ffd1a6",
                      color: "#8a4b00",
                      borderRadius: "8px",
                    }}
                  >
                    <i
                      className="tf-icons bx bx-calendar-check"
                      style={{ fontSize: "24px" }}
                    ></i>
                  </div>
                  <p className="mb-1" style={{ fontSize: "12px" }}>
                    Masuk Telat
                  </p>
                  <h6
                    className="card-title mb-2"
                    style={{ fontSize: "16px", fontWeight: "bold" }}
                  >
                    {countStatus.telat}
                  </h6>
                </div>
              </div>
            </div>

            {/* Izin/Cuti */}
            <div className="col-6 col-md-3 mb-4">
              <div className="card h-100">
                <div className="card-body p-3">
                  <div
                    className="mb-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: "40px",
                      height: "40px",
                      backgroundColor: "#fff9b1",
                      color: "#7c6500",
                      borderRadius: "8px",
                    }}
                  >
                    <i
                      className="tf-icons bx bx-calendar-check"
                      style={{ fontSize: "24px" }}
                    ></i>
                  </div>
                  <p className="mb-1" style={{ fontSize: "12px" }}>
                    Izin/Cuti
                  </p>
                  <h6
                    className="card-title mb-2"
                    style={{ fontSize: "16px", fontWeight: "bold" }}
                  >
                    {countStatus.izin_cuti}
                  </h6>
                </div>
              </div>
            </div>

            {/* Tidak Hadir */}
            <div className="col-6 col-md-3 mb-4">
              <div className="card h-100">
                <div className="card-body p-3">
                  <div
                    className="mb-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: "40px",
                      height: "40px",
                      backgroundColor: "#f8d7da",
                      color: "#7c6500",
                      borderRadius: "8px",
                    }}
                  >
                    <i
                      className="tf-icons bx bx-calendar-check"
                      style={{ fontSize: "24px" }}
                    ></i>
                  </div>
                  <p className="mb-1" style={{ fontSize: "12px" }}>
                    Tidak Hadir
                  </p>
                  <h6
                    className="card-title mb-2"
                    style={{ fontSize: "16px", fontWeight: "bold" }}
                  >
                    {countStatus.tidak_absen}
                  </h6>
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

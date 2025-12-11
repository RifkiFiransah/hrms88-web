import { useEffect, useState } from "react";
import "./indexPage.css";

export default function IndexPage() {
  const [activeRole, setActiveRole] = useState("karyawan");
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const id_role = localStorage.getItem("id_role");

  const roleData = {
    karyawan: {
      nama: "Karyawan",
      warna: "#10b981",
      icon: "bx bx-user",
      overview:
        "Karyawan memiliki hak akses untuk melakukan login, melihat data pribadi, melakukan absensi harian, serta melihat jadwal kerja, lembur, dan slip gaji bulanan secara transparan. Selain itu, karyawan dapat mengajukan cuti atau izin melalui sistem kepada atasan serta mengirimkan laporan aktivitas harian sebagai bagian dari pelaporan kinerja kerja",
      fitur: [
        {
          title: "Login",
          desc: "Masuk ke sistem dengan username dan password",
          icon: "bx bx-log-in",
        },
        {
          title: "Profil Pribadi",
          desc: "Melihat dan mengelola data pribadi Anda",
          icon: "bx bx-user-circle",
        },
        {
          title: "Absensi Harian",
          desc: "Melakukan absensi masuk dan pulang setiap hari",
          icon: "bx bx-id-card",
        },
        {
          title: "Jadwal Kerja",
          desc: "Melihat jadwal shift dan waktu kerja Anda",
          icon: "bx bx-calendar-check",
        },
        {
          title: "Cuti/Izin",
          desc: "Mengajukan permohonan cuti atau izin kepada atasan",
          icon: "bx bx-calendar-x",
        },
        {
          title: "Slip Gaji",
          desc: "Melihat slip gaji bulanan secara transparan",
          icon: "bx bx-money",
        },
        {
          title: "Laporan Kinerja",
          desc: "Mengirimkan laporan aktivitas harian",
          icon: "bx bx-file-blank",
        },
      ],
      langkah: [
        {
          no: 1,
          judul: "Login ke Sistem",
          desc: "Masukkan username dan password Anda di halaman login",
          icon: "bx bx-log-in-circle",
          color: "#10b981",
        },
        // {
        //   no: 2,
        //   judul: "Verifikasi Identitas",
        //   desc: "Jika diperlukan, lengkapi verifikasi dua faktor",
        //   icon: "bx bx-shield",
        //   color: "#10b981",
        // },
        {
          no: 2,
          judul: "Dashboard Utama",
          desc: "Lihat ringkasan informasi penting Anda",
          icon: "bx bx-home-circle",
          color: "#10b981",
        },
        {
          no: 3,
          judul: "Absensi Harian",
          desc: "Klik tombol 'Absen Masuk' dan 'Absen Pulang' pada jadwal Anda",
          icon: "bx bx-check-circle",
          color: "#10b981",
        },
        {
          no: 4,
          judul: "Cek Jadwal",
          desc: "Lihat jadwal kerja Anda di menu Jadwal Shift",
          icon: "bx bx-calendar-check",
          color: "#10b981",
        },
        {
          no: 5,
          judul: "Ajukan Cuti/Izin",
          desc: "Klik menu Cuti/Izin dan isi form pengajuan",
          icon: "bx bx-calendar-x",
          color: "#10b981",
        },
        {
          no: 6,
          judul: "Lihat Slip Gaji",
          desc: "Akses slip gaji bulanan di menu Slip Gaji",
          icon: "bx bx-wallet",
          color: "#10b981",
        },
      ],
    },
    personalia: {
      nama: "Personalia",
      warna: "#f97316",
      icon: "bx bx-briefcase-alt",
      overview:
        "Personalia memiliki hak akses untuk melakukan login, mengelola data karyawan, jadwal kerja, serta mengelola data cuti atau izin karyawan untuk meninjau disetujui atau ditolaknya cuti/izin yang diajukan oleh karyawan. Personalia juga bertanggung jawab terhadap proses laporan data penggajian berdasarkan data kehadiran dan lembur yang terekam dalam sistem. Selain itu, personalia dapat memantau laporan absensi dan kinerja harian karyawan pada setiap cabang atau unit kerja untuk memastikan kelancaran administrasi sumber daya manusia.",
      fitur: [
        {
          title: "Manajemen Karyawan",
          desc: "Menambah, mengubah, atau menghapus data karyawan",
          icon: "bx bx-group",
        },
        {
          title: "Jadwal Kerja",
          desc: "Mengelola dan membuat jadwal shift karyawan",
          icon: "bx bx-calendar-alt",
        },
        {
          title: "Monitoring Cuti/Izin",
          desc: "Meninjau rekapan pengajuan cuti atau izin",
          icon: "bx bx-check-circle",
        },
        {
          title: "Laporan Absensi",
          desc: "Memantau laporan absensi harian karyawan",
          icon: "bx bx-list-check",
        },
        {
          title: "Penggajian",
          desc: "Memproses laporan data penggajian berdasarkan kehadiran",
          icon: "bx bx-money",
        },
        {
          title: "Laporan Kinerja",
          desc: "Memantau laporan kinerja harian karyawan setiap cabang",
          icon: "bx bx-bar-chart",
        },
      ],
      langkah: [
        {
          no: 1,
          judul: "Login",
          desc: "Masuk ke sistem dengan kredensial Personalia",
          icon: "bx bx-log-in-circle",
          color: "#f97316",
        },
        {
          no: 2,
          judul: "Kelola Data Karyawan",
          desc: "Akses menu Karyawan untuk mengelola data karyawan",
          icon: "bx bx-group",
          color: "#f97316",
        },
        {
          no: 3,
          judul: "Buat Jadwal Shift",
          desc: "Buat dan atur jadwal kerja di menu Kelola Jadwal",
          icon: "bx bx-calendar-alt",
          color: "#f97316",
        },
        {
          no: 4,
          judul: "Tinjau Pengajuan Cuti/Izin",
          desc: "Periksa dan setujui/tolak pengajuan di menu Cuti/Izin",
          icon: "bx bx-check-double",
          color: "#f97316",
        },
        {
          no: 5,
          judul: "Monitor Absensi",
          desc: "Lihat laporan absensi real-time di menu Laporan Absensi",
          icon: "bx bx-list-check",
          color: "#f97316",
        },
        {
          no: 6,
          judul: "Proses Penggajian",
          desc: "Verifikasi dan proses penggajian di menu Penggajian",
          icon: "bx bx-money",
          color: "#f97316",
        },
        // {
        //   no: 7,
        //   judul: "Export Laporan",
        //   desc: "Export laporan dalam format Excel atau PDF",
        //   icon: "bx bx-download",
        //   color: "#f97316",
        // },
      ],
    },
    manajer: {
      nama: "Manajer",
      warna: "#03c3ec",
      icon: "bx bx-crown",
      overview:
        "Manajer memiliki hak akses untuk melakukan login, mengelola data karyawan, serta melihat laporan absensi harian, jadwal kerja, dan data cuti atau izin karyawan. Manajer memiliki kewenangan khusus untuk meninjau, menyetujui, atau menolak pengajuan cuti dan izin yang diajukan oleh karyawan melalui sistem. Selain itu, Manajer juga dapat memantau data kinerja harian karyawan di bawah tanggung jawabnya, serta mengakses data kantor, gudang, unit, shift kerja, serta Manajer dapat melakukan verifikasi terhadap laporan Penggajian Karyawan yang telah dilakukan proses oleh Personalia di dalam sistem digital.",
      fitur: [
        {
          title: "Manajemen Tim",
          desc: "Mengelola data karyawan di tim Anda",
          icon: "bx bx-group",
        },
        {
          title: "Laporan Absensi",
          desc: "Melihat laporan absensi harian karyawan tim",
          icon: "bx bx-id-card",
        },
        {
          title: "Persetujuan Cuti/Izin",
          desc: "Meninjau dan menyetujui/menolak pengajuan cuti atau izin",
          icon: "bx bx-check-double",
        },
        {
          title: "Jadwal Kerja",
          desc: "Melihat jadwal kerja dan shift karyawan tim",
          icon: "bx bx-calendar-check",
        },
        {
          title: "Laporan Kinerja",
          desc: "Memantau laporan kinerja harian karyawan",
          icon: "bx bx-bar-chart-alt-2",
        },
        {
          title: "Verifikasi Penggajian",
          desc: "Melakukan verifikasi laporan penggajian karyawan",
          icon: "bx bx-wallet-alt",
        },
      ],
      langkah: [
        {
          no: 1,
          judul: "Login",
          desc: "Masuk ke sistem dengan kredensial Manajer",
          icon: "bx bx-log-in-circle",
          color: "#03c3ec",
        },
        {
          no: 2,
          judul: "Dashboard Manajer",
          desc: "Lihat ringkasan tim Anda di dashboard",
          icon: "bx bx-home-circle",
          color: "#03c3ec",
        },
        {
          no: 3,
          judul: "Monitor Tim",
          desc: "Lihat rekap kinerja karyawan di bawah tanggung jawab Anda",
          icon: "bx bx-group",
          color: "#03c3ec",
        },
        {
          no: 4,
          judul: "Tinjau Absensi",
          desc: "Pantau absensi harian tim di menu Laporan Absensi",
          icon: "bx bx-check-circle",
          color: "#03c3ec",
        },
        {
          no: 5,
          judul: "Setujui Cuti/Izin",
          desc: "Tinjau dan setujui/tolak pengajuan cuti/izin",
          icon: "bx bx-check-double",
          color: "#03c3ec",
        },
        {
          no: 6,
          judul: "Lihat Jadwal",
          desc: "Memantau jadwal kerja dan shift karyawan tim",
          icon: "bx bx-calendar-check",
          color: "#03c3ec",
        },
        {
          no: 7,
          judul: "Verifikasi Gaji",
          desc: "Verifikasi laporan penggajian yang telah diproses Personalia",
          icon: "bx bx-wallet-alt",
          color: "#03c3ec",
        },
      ],
    },
    "it-support": {
      nama: "IT Support",
      warna: "#696cff",
      icon: "bx bx-support",
      overview:
        "IT Support memiliki hak akses untuk melakukan login, mengelola data pengguna yang terdiri atas personalia, manajer, dan karyawan, serta memantau laporan kinerja harian seluruh karyawan. Selain itu, IT Support juga berwenang mengelola data kantor, gudang, unit, jadwal, dan shift kerja. IT Support dapat melihat data absensi karyawan, data cuti atau izin, serta mencetak slip gaji yang dihasilkan oleh sistem.",
      fitur: [
        {
          title: "Manajemen Pengguna",
          desc: "Mengelola akun semua role di sistem",
          icon: "bx bx-user-check",
        },
        {
          title: "Data Kantor",
          desc: "Mengelola data kantor/cabang perusahaan",
          icon: "bx bx-building-house",
        },
        {
          title: "Data Gudang",
          desc: "Mengelola data gudang/lokasi penyimpanan",
          icon: "bx bx-package",
        },
        {
          title: "Data Unit",
          desc: "Mengelola unit/departemen organisasi",
          icon: "bx bx-cube",
        },
        {
          title: "Kelola Shift",
          desc: "Membuat dan mengatur shift kerja",
          icon: "bx bx-time",
        },
        {
          title: "Kelola Jadwal",
          desc: "Mengelola jadwal shift untuk semua karyawan",
          icon: "bx bx-calendar-alt",
        },
        {
          title: "Laporan Absensi",
          desc: "Memantau laporan absensi seluruh karyawan",
          icon: "bx bx-list-check",
        },
        {
          title: "Laporan Kinerja",
          desc: "Memantau laporan kinerja semua karyawan",
          icon: "bx bx-bar-chart",
        },
        {
          title: "Data Penggajian",
          desc: "Melihat dan mencetak slip gaji karyawan",
          icon: "bx bx-money",
        },
      ],
      langkah: [
        {
          no: 1,
          judul: "Login",
          desc: "Masuk ke sistem dengan kredensial IT Support",
          icon: "bx bx-log-in-circle",
          color: "#696cff",
        },
        {
          no: 2,
          judul: "Dashboard Admin",
          desc: "Lihat overview sistem dan statistik keseluruhan",
          icon: "bx bx-home-circle",
          color: "#696cff",
        },
        {
          no: 3,
          judul: "Kelola Pengguna",
          desc: "Akses menu Manajemen Pengguna untuk menambah/edit akun",
          icon: "bx bx-user-check",
          color: "#696cff",
        },
        {
          no: 4,
          judul: "Setup Data Master",
          desc: "Atur data kantor, gudang, dan unit di menu Master Data",
          icon: "bx bx-cube",
          color: "#696cff",
        },
        {
          no: 5,
          judul: "Kelola Shift",
          desc: "Buat shift kerja di menu Kelola Shift",
          icon: "bx bx-time",
          color: "#696cff",
        },
        {
          no: 6,
          judul: "Kelola Jadwal",
          desc: "Atur jadwal shift karyawan di menu Kelola Jadwal",
          icon: "bx bx-calendar-alt",
          color: "#696cff",
        },
        {
          no: 7,
          judul: "Monitor Sistem",
          desc: "Pantau laporan absensi dan kinerja di menu Laporan",
          icon: "bx bx-bar-chart",
          color: "#696cff",
        },
        {
          no: 8,
          judul: "Kelola Penggajian",
          desc: "Verifikasi dan cetak slip gaji di menu Penggajian",
          icon: "bx bx-money",
          color: "#696cff",
        },
      ],
    },
  };

  const faqData = [
    {
      pertanyaan: "Bagaimana cara login ke sistem HRM?",
      jawaban:
        "Kunjungi halaman login, masukkan username dan password Anda, kemudian klik tombol Login. Jika terjadi kesalahan, hubungi IT Support.",
    },
    {
      pertanyaan: "Bagaimana cara melakukan absensi?",
      jawaban:
        "Karyawan dapat melakukan absensi dengan masuk ke Halaman Dashboard, kemudian klik tombol 'Absen Masuk' saat tiba dan 'Absen Pulang' saat pulang. Sistem akan merekam waktu secara otomatis.",
    },
    {
      pertanyaan: "Bagaimana cara mengajukan cuti atau izin?",
      jawaban:
        "Karyawan dapat mengajukan cuti/izin melalui menu Cuti/Izin, isi form dengan lengkap, kemudian submit. Atasan akan menerima data tersebut kemudian melakukan persetujuan.",
    },
    {
      pertanyaan: "Bagaimana cara melihat slip gaji?",
      jawaban:
        "Klik menu Slip Gaji, pilih bulan yang ingin dilihat, kemudian sistem akan menampilkan slip gaji Anda dalam bentuk digital.",
    },
    {
      pertanyaan: "Bagaimana jika lupa password?",
      jawaban:
        "Silahkan hubungi IT Support / Customer Service untuk melakukan reset password akun Anda.",
    },
    // {
    //   pertanyaan: "Siapa yang dapat menyetujui pengajuan cuti/izin?",
    //   jawaban:
    //     "Manajer dan Personalia memiliki wewenang untuk menyetujui atau menolak pengajuan cuti/izin yang masuk ke sistem.",
    // },
  ];

  const getCurrentRoleData = () => {
    if (id_role === "1") return roleData["it-support"];
    if (id_role === "2") return roleData.personalia;
    if (id_role === "3") return roleData.manajer;
    if (id_role === "4") return roleData.karyawan;
    return roleData.karyawan;
  };

  const currentRole = getCurrentRoleData();

  return (
    <div>
      {/* Header */}
      <div className="row mb-4">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h4 className="card-title mb-2">
                    <i className="bx bx-help-circle"></i> Pusat Bantuan &
                    Panduan
                  </h4>
                  <p className="text-muted mb-0">
                    Pelajari cara menggunakan HRM System sesuai dengan peran
                    Anda dalam organisasi
                  </p>
                </div>
                <div className="col-md-4 text-center mt-3 mt-md-0">
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      margin: "0 auto",
                      background: `${currentRole.warna}20`,
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <i
                      className={currentRole.icon}
                      style={{
                        fontSize: "40px",
                        color: currentRole.warna,
                      }}
                    ></i>
                  </div>
                  <p className="text-muted small mt-2 mb-0">
                    {currentRole.nama}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Role Selector */}
      <div className="row mb-4">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-body pb-2">
              <h6 className="mb-3">Lihat Panduan Untuk Role:</h6>
              <div className="btn-group w-100 flex-wrap" role="group">
                <button
                  className={`btn btn-sm ${
                    activeRole === "karyawan"
                      ? "btn-success"
                      : "btn-outline-success"
                  }`}
                  onClick={() => {
                    setActiveRole("karyawan");
                    setActiveTab("overview");
                  }}
                >
                  <i className="bx bx-user"></i> Karyawan
                </button>
                <button
                  className={`btn btn-sm ${
                    activeRole === "manajer" ? "btn-info" : "btn-outline-info"
                  }`}
                  onClick={() => {
                    setActiveRole("manajer");
                    setActiveTab("overview");
                  }}
                >
                  <i className="bx bx-crown"></i> Manajer
                </button>
                <button
                  className={`btn btn-sm ${
                    activeRole === "personalia"
                      ? "btn-warning"
                      : "btn-outline-warning"
                  }`}
                  onClick={() => {
                    setActiveRole("personalia");
                    setActiveTab("overview");
                  }}
                >
                  <i className="bx bx-briefcase-alt"></i> Personalia
                </button>
                <button
                  className={`btn btn-sm ${
                    activeRole === "it-support"
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => {
                    setActiveRole("it-support");
                    setActiveTab("overview");
                  }}
                >
                  <i className="bx bx-support"></i> IT Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="row">
        <div className="col-lg-12 mb-4">
          <div className="card">
            <div className="card-body">
              {/* Tabs */}
              <ul
                className="nav nav-tabs nav-fill"
                role="tablist"
                style={{ borderBottom: "1px solid #e0e0e0" }}
              >
                <li className="nav-item">
                  <button
                    className={`nav-link ${
                      activeTab === "overview" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("overview")}
                    style={{
                      color:
                        activeTab === "overview"
                          ? roleData[activeRole].warna
                          : "#999",
                      borderBottom:
                        activeTab === "overview"
                          ? `3px solid ${roleData[activeRole].warna}`
                          : "none",
                      fontWeight: activeTab === "overview" ? "600" : "400",
                    }}
                  >
                    <i className="bx bx-info-circle"></i> Ringkasan
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${
                      activeTab === "fitur" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("fitur")}
                    style={{
                      color:
                        activeTab === "fitur"
                          ? roleData[activeRole].warna
                          : "#999",
                      borderBottom:
                        activeTab === "fitur"
                          ? `3px solid ${roleData[activeRole].warna}`
                          : "none",
                      fontWeight: activeTab === "fitur" ? "600" : "400",
                    }}
                  >
                    <i className="bx bx-star"></i> Fitur Utama
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${
                      activeTab === "langkah" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("langkah")}
                    style={{
                      color:
                        activeTab === "langkah"
                          ? roleData[activeRole].warna
                          : "#999",
                      borderBottom:
                        activeTab === "langkah"
                          ? `3px solid ${roleData[activeRole].warna}`
                          : "none",
                      fontWeight: activeTab === "langkah" ? "600" : "400",
                    }}
                  >
                    <i className="bx bx-list-check"></i> Panduan Langkah
                  </button>
                </li>
              </ul>

              {/* Tab Content */}
              <div style={{ marginTop: "24px" }}>
                {/* Overview Tab */}
                {activeTab === "overview" && (
                  <div>
                    <h5 className="mb-3">Ringkasan Peran</h5>
                    <p className="mb-0 text-muted">
                      {roleData[activeRole].overview}
                    </p>
                  </div>
                )}

                {/* Fitur Tab */}
                {activeTab === "fitur" && (
                  <div>
                    <h5 className="mb-4">Fitur yang Dapat Diakses</h5>
                    <div className="row g-3">
                      {roleData[activeRole].fitur.map((item, idx) => (
                        <div key={idx} className="col-md-6 col-lg-4">
                          <div
                            className="card h-100 bantuan-fitur-card"
                            style={{
                              border: `1px solid ${roleData[activeRole].warna}30`,
                              transition: "all 0.3s ease",
                              cursor: "pointer",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.boxShadow = `0 8px 16px ${roleData[activeRole].warna}20`;
                              e.currentTarget.style.transform =
                                "translateY(-4px)";
                              e.currentTarget.style.borderColor =
                                roleData[activeRole].warna;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.boxShadow =
                                "0 2px 4px rgba(0,0,0,0.05)";
                              e.currentTarget.style.transform = "translateY(0)";
                              e.currentTarget.style.borderColor = `${roleData[activeRole].warna}30`;
                            }}
                          >
                            <div className="card-body">
                              <div
                                className="mb-3"
                                style={{
                                  fontSize: "36px",
                                  color: roleData[activeRole].warna,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  width: "56px",
                                  height: "56px",
                                  backgroundColor: `${roleData[activeRole].warna}15`,
                                  borderRadius: "10px",
                                }}
                              >
                                <i className={item.icon}></i>
                              </div>
                              <h6
                                className="card-title mb-2"
                                style={{ fontWeight: "600" }}
                              >
                                {item.title}
                              </h6>
                              <p
                                className="card-text text-muted"
                                style={{ fontSize: "13px", lineHeight: "1.5" }}
                              >
                                {item.desc}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Langkah Tab - Numbered Version */}
                {activeTab === "langkah" && (
                  <div>
                    <h5 className="mb-4">Panduan Langkah Demi Langkah</h5>
                    <div
                      className="steps-grid-container"
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fit, minmax(300px, 1fr))",
                        gap: "20px",
                      }}
                    >
                      {roleData[activeRole].langkah.map((item, idx) => (
                        <div
                          key={idx}
                          className="step-numbered-card"
                          style={{
                            position: "relative",
                            transition: "all 0.3s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform =
                              "translateY(-6px)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                          }}
                        >
                          {/* Step Number Badge */}
                          <div
                            className="step-number-badge"
                            style={{
                              position: "absolute",
                              top: "-12px",
                              left: "5px",
                              backgroundColor: item.color,
                              color: "white",
                              width: "35px",
                              height: "35px",
                              borderRadius: "50%",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontWeight: "bold",
                              fontSize: "14px",
                              boxShadow: `0 4px 12px ${item.color}40`,
                              zIndex: 2,
                            }}
                          >
                            {item.no}
                          </div>

                          {/* Step Card */}
                          <div
                            className="step-card-content"
                            style={{
                              borderLeft: `5px solid ${item.color}`,
                              backgroundColor: `${item.color}08`,
                              padding: "20px",
                              borderRadius: "8px",
                              marginTop: "12px",
                              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                              transition: "all 0.3s ease",
                              border: `1px solid ${item.color}20`,
                            }}
                          >
                            <div
                              className="step-header"
                              style={{
                                display: "flex",
                                alignItems: "flex-end",
                                justifyContent: "flex-start",
                                gap: "12px",
                                marginTop: "10px",
                                marginBottom: "12px",
                              }}
                            >
                              <div
                                className="step-icon"
                                style={{
                                  backgroundColor: item.color,
                                  color: "white",
                                  width: "40px",
                                  height: "40px",
                                  borderRadius: "8px",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: "20px",
                                  flexShrink: 0,
                                }}
                              >
                                <i className={item.icon}></i>
                              </div>
                              <h6
                                className="step-title"
                                style={{
                                  margin: 0,
                                  fontWeight: "600",
                                  color: "#333",
                                  fontSize: "15px",
                                  marginTop: "2px",
                                }}
                              >
                                {item.judul}
                              </h6>
                            </div>
                            <p
                              className="step-description"
                              style={{
                                margin: 0,
                                fontSize: "13px",
                                color: "#666",
                                lineHeight: "1.6",
                                paddingLeft: "52px",
                              }}
                            >
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="row">
        <div className="col-lg-12 mb-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title mb-4">
                <i className="bx bx-question-mark"></i> Pertanyaan yang Sering
                Diajukan (FAQ)
              </h5>
              <div className="accordion" id="accordionFAQ">
                {faqData.map((item, idx) => (
                  <div
                    key={idx}
                    className="accordion-item"
                    style={{
                      border: "1px solid #e5e7eb",
                      marginBottom: "12px",
                      borderRadius: "8px",
                      overflow: "hidden",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#faq-${idx}`}
                        style={{
                          backgroundColor: "#f9fafb",
                          padding: "16px 20px",
                          fontWeight: "500",
                          fontSize: "14px",
                          color: "#1f2937",
                          border: "none",
                          transition: "all 0.3s ease",
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = `${roleData[activeRole].warna}10`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "#f9fafb";
                        }}
                      >
                        <i
                          className="bx bx-help-circle"
                          style={{
                            fontSize: "18px",
                            color: roleData[activeRole].warna,
                          }}
                        ></i>
                        {item.pertanyaan}
                      </button>
                    </h2>
                    <div
                      id={`faq-${idx}`}
                      className="accordion-collapse collapse"
                      data-bs-parent="#accordionFAQ"
                    >
                      <div
                        className="accordion-body"
                        style={{
                          fontSize: "14px",
                          color: "#4b5563",
                          padding: "20px",
                          backgroundColor: "#fff",
                          lineHeight: "1.6",
                          borderTop: `2px solid ${roleData[activeRole].warna}20`,
                        }}
                      >
                        {item.jawaban}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Support Section */}
      <div className="row mb-4">
        <div className="col-lg-12">
          <div
            className="card"
            style={{
              background: `linear-gradient(135deg, ${roleData[activeRole].warna}15 0%, ${roleData[activeRole].warna}08 100%)`,
              border: `2px solid ${roleData[activeRole].warna}30`,
              boxShadow: `0 4px 12px ${roleData[activeRole].warna}15`,
            }}
          >
            <div className="card-body text-center py-5">
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  backgroundColor: `${roleData[activeRole].warna}20`,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                }}
              >
                <i
                  className="bx bx-headphone"
                  style={{
                    fontSize: "32px",
                    color: roleData[activeRole].warna,
                  }}
                ></i>
              </div>
              <h5 className="mb-2" style={{ fontWeight: "600" }}>
                Butuh Bantuan Lebih Lanjut?
              </h5>
              <p className="text-muted mb-4" style={{ fontSize: "14px" }}>
                Jika Anda tidak menemukan jawaban di sini, silakan hubungi tim
                support kami untuk bantuan lebih lanjut
              </p>
              <div className="row g-3 justify-content-center">
                <div className="col-auto">
                  <a
                    href="mailto:muhammadrifkifiransah@gmail.com"
                    className="btn btn-sm"
                    style={{
                      background: roleData[activeRole].warna,
                      color: "white",
                      fontWeight: "500",
                      padding: "8px 20px",
                      border: "none",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = "0.9";
                      e.currentTarget.style.transform = "scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = "1";
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  >
                    <i className="bx bx-envelope"></i> Email Support
                  </a>
                </div>
                <div className="col-auto">
                  <button
                    className="btn btn-sm"
                    style={{
                      backgroundColor: "white",
                      color: roleData[activeRole].warna,
                      border: `2px solid ${roleData[activeRole].warna}`,
                      fontWeight: "500",
                      padding: "8px 20px",
                      transition: "all 0.3s ease",
                    }}
                    onClick={() => setActiveTab("langkah")}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        roleData[activeRole].warna;
                      e.currentTarget.style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "white";
                      e.currentTarget.style.color = roleData[activeRole].warna;
                    }}
                  >
                    <i className="bx bx-phone"></i> Hubungi IT Support
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

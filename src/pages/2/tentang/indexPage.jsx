import { useEffect, useState } from "react";
// import "./indexPage.css";

export default function IndexPage() {
  const [activeTab, setActiveTab] = useState("tim");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const teamMembers = [
    {
      id: 1,
      nama: "M Rifki Firansah",
      posisi: "Project Lead & Full Stack Developer",
      foto: "../../../../public/assets/img/profiles/pict-me.png",
      deskripsi: "Mengelola project dan mengembangkan backend & frontend",
      sosial: {
        linkedin: "www.linkedin.com/in/muhammad-rifki-firansah-670109249",
        github: "github.com/rifkifiransah",
        email: "muhammadrifkifiransah@gmail.com",
      },
    },
    {
      id: 2,
      nama: "Muhammad Fahmi",
      posisi: "Requirement Designer",
      foto: "../../../../public/assets/img/profiles/profile.png",
      deskripsi: "Mengembangkan interface dan user experience",
      sosial: {
        linkedin: "www.linkedin.com/in/muhammad-rifki-firansah-670109249",
        github: "github.com/rifkifiransah",
        email: "muhammadrifkifiransah@gmail.com",
      },
    },
    {
      id: 3,
      nama: "Cahyandi",
      posisi: "Naskah & Administrasi",
      foto: "../../../../public/assets/img/profiles/profile.png",
      deskripsi: "Bertanggung jawab pada dokumentasi dan administrasi project",
      sosial: {
        linkedin: "www.linkedin.com/in/muhammad-rifki-firansah-670109249",
        github: "github.com/rifkifiransah",
        email: "muhammadrifkifiransah@gmail.com",
      },
    },
    {
      id: 4,
      nama: "Farhand Desyamfiturrahman",
      posisi: "Naskah & Administrasi",
      foto: "../../../../public/assets/img/profiles/profile.png",
      deskripsi: "Bertanggung jawab pada dokumentasi dan administrasi project",
      sosial: {
        linkedin: "www.linkedin.com/in/muhammad-rifki-firansah-670109249",
        github: "github.com/rifkifiransah",
        email: "muhammadrifkifiransah@gmail.com",
      },
    },
  ];

  // const teknologi = [
  //   {
  //     kategori: "Frontend",
  //     tools: ["React", "Vite", "Bootstrap 5", "Chart.js", "Axios"],
  //   },
  //   {
  //     kategori: "Backend",
  //     tools: ["Node.js", "Express", "MySQL", "JWT", "Multer"],
  //   },
  //   {
  //     kategori: "Tools",
  //     tools: [
  //       "Git",
  //       "GitHub",
  //       "Visual Studio Code",
  //       "Postman",
  //       "MySQL Workbench",
  //     ],
  //   },
  // ];

  const fitur = [
    {
      icon: "bx bx-calendar-alt",
      title: "Manajemen Karyawan & Shift Penjadwalan",
      desc: "Kelola data karyawan, departemen, unit, dan kantor, Mengatur jadwal kerja dan shift karyawan secara fleksibel",
      color: "#696cff",
    },
    {
      icon: "bx bx-money",
      title: "Sistem Penggajian",
      desc: "Otomatisasi perhitungan gaji berdasarkan absensi dan lembur",
      color: "#03c3ec",
    },
    {
      icon: "bx bx-id-card",
      title: "Sistem Absensi",
      desc: "Pencatatan absensi real-time dengan tracking lokasi",
      color: "#ff6384",
    },
    // {
    //   icon: "bx bx-file-blank",
    //   title: "Laporan & Analitik",
    //   desc: "Generate laporan lengkap dengan visualisasi data",
    //   color: "#ffce56",
    // },
    // {
    //   icon: "bx bx-bell",
    //   title: "Notifikasi",
    //   desc: "Sistem notifikasi real-time untuk update penting",
    //   color: "#10b981",
    // },
    // {
    //   icon: "bx bx-shield-alt",
    //   title: "Keamanan",
    //   desc: "Autentikasi JWT dan role-based access control",
    //   color: "#f97316",
    // },
  ];

  return (
    <div>
      {/* Header Section */}
      {/* <div className="row">
        <div className="col-lg-12 mb-4">
          <div className="card">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col-lg-8">
                  <h4 className="card-title mb-2">
                    <i className="bx bx-info-circle"></i> Tentang HRM System
                  </h4>
                  <p className="text-muted mb-3">
                    Human Resource Management System - Solusi Manajemen SDM
                    Terintegrasi
                  </p>
                  <p className="mb-0">
                    Platform manajemen sumber daya manusia yang dirancang untuk
                    memudahkan pengelolaan data karyawan, jadwal shift, absensi,
                    dan laporan kinerja dalam satu dashboard yang user-friendly.
                  </p>
                </div>
                <div className="col-lg-4 text-center mt-3 mt-lg-0">
                  <img
                    src="/assets/img/logos/armada88.png"
                    alt="HRM Logo"
                    style={{ maxWidth: "120px", height: "auto" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Fitur Section */}
      <div className="row mb-4">
        <div className="col-lg-12">
          <h5 className="mb-3">
            Tentang Tim Pengembang
          </h5>
        </div>
        {fitur.map((item, index) => (
          <div key={index} className="col-md-6 col-lg-4 mb-3">
            <div className="card h-100 fitur-card">
              <div className="card-body">
                <div className="mb-3">
                  <i
                    className={item.icon}
                    style={{ fontSize: "32px", color: item.color }}
                  ></i>
                </div>
                <h5 className="card-title mb-2">{item.title}</h5>
                <p
                  className="card-text text-muted mb-0"
                  style={{ fontSize: "13px" }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="row mb-4">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-body pb-2">
              <div className="btn-group w-100" role="group">
                <button
                  className={`btn btn-sm ${
                    activeTab === "tim" ? "btn-primary" : "btn-outline-primary"
                  }`}
                  onClick={() => setActiveTab("tim")}
                >
                  <i className="bx bx-group"></i> Tim Pengembang
                </button>
                {/* <button
                  className={`btn btn-sm ${
                    activeTab === "teknologi"
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => setActiveTab("teknologi")}
                >
                  <i className="bx bx-code-block"></i> Teknologi
                </button> */}
                <button
                  className={`btn btn-sm ${
                    activeTab === "informasi"
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => setActiveTab("informasi")}
                >
                  <i className="bx bx-info-circle"></i> Informasi
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tim Tab */}
      {activeTab === "tim" && (
        <div className="row">
          {teamMembers.map((member) => (
            <div key={member.id} className="col-md-6 col-lg-3 mb-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <img
                    src={member.foto}
                    alt={member.nama}
                    className="rounded-circle mb-3"
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                    }}
                  />
                  <h5 className="card-title mb-1">{member.nama}</h5>
                  <p
                    className="text-primary mb-2"
                    style={{ fontSize: "12px", fontWeight: "600" }}
                  >
                    {member.posisi}
                  </p>
                  <p className="text-muted mb-3" style={{ fontSize: "13px" }}>
                    {member.deskripsi}
                  </p>
                  <div className="d-flex justify-content-center gap-2">
                    <a
                      href={`https://${member.sosial.linkedin}`}
                      className="btn btn-sm btn-outline-primary"
                      title="LinkedIn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bx bxl-linkedin"></i>
                    </a>
                    <a
                      href={`https://${member.sosial.github}`}
                      className="btn btn-sm btn-outline-primary"
                      title="GitHub"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bx bxl-github"></i>
                    </a>
                    <a
                      href={`mailto:${member.sosial.email}`}
                      className="btn btn-sm btn-outline-primary"
                      title="Email"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bx bx-envelope"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Teknologi Tab */}
      {/* {activeTab === "teknologi" && (
        <div className="row">
          {teknologi.map((tech, index) => (
            <div key={index} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title mb-3">
                    <i
                      className={
                        tech.kategori === "Frontend"
                          ? "bx bx-palette"
                          : tech.kategori === "Backend"
                          ? "bx bx-server"
                          : "bx bx-wrench"
                      }
                    ></i>{" "}
                    {tech.kategori}
                  </h5>
                  <div className="list-group list-group-flush">
                    {tech.tools.map((tool, idx) => (
                      <div
                        key={idx}
                        className="list-group-item px-0 py-2 border-0"
                      >
                        <i
                          className="bx bx-check"
                          style={{ color: "#10b981" }}
                        ></i>
                        <span className="ms-2">{tool}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )} */}

      {/* Informasi Tab */}
      {activeTab === "informasi" && (
        <div className="row">
          <div className="col-lg-8 mb-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title mb-3">
                  <i className="bx bx-info-circle"></i> Tentang Aplikasi
                </h5>
                <p>
                  Human Resource Management System (HRM) adalah aplikasi web
                  yang dirancang khusus untuk memenuhi kebutuhan manajemen
                  sumber daya manusia di perusahaan modern. Aplikasi ini
                  menyediakan solusi terintegrasi untuk mengelola data karyawan,
                  jadwal kerja, absensi, dan laporan kinerja.
                </p>
                <hr />
                <h5 className="card-title mb-3">
                  <i className="bx bx-target-lock"></i> Target Pengguna
                </h5>
                <p>
                  HRM System dirancang untuk berbagai kalangan pengguna mulai
                  dari Administrator / IT Support, Manager, hingga Karyawan. Setiap pengguna
                  mendapatkan akses sesuai dengan role dan tanggung jawab
                  mereka.
                </p>
                <hr />
                <h5 className="card-title mb-3">
                  <i className="bx bx-check-double"></i> Keunggulan
                </h5>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item px-0">
                    <i className="bx bx-check" style={{ color: "#10b981" }}></i>
                    <span className="ms-2">
                      Dashboard yang intuitif dan mudah digunakan
                    </span>
                  </li>
                  <li className="list-group-item px-0">
                    <i className="bx bx-check" style={{ color: "#10b981" }}></i>
                    <span className="ms-2">
                      Real-time tracking absensi dengan fitur geolocation
                    </span>
                  </li>
                  <li className="list-group-item px-0">
                    <i className="bx bx-check" style={{ color: "#10b981" }}></i>
                    <span className="ms-2">
                      Laporan komprehensif dengan transparansi data
                    </span>
                  </li>
                  <li className="list-group-item px-0">
                    <i className="bx bx-check" style={{ color: "#10b981" }}></i>
                    <span className="ms-2">Mobile responsive design</span>
                  </li>
                  <li className="list-group-item px-0">
                    <i className="bx bx-check" style={{ color: "#10b981" }}></i>
                    <span className="ms-2">
                      Support digunakan untuk mengelola data dari berbagai gudang dan kantor
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mb-4">
            <div className="card mb-3">
              <div className="card-body">
                <h5 className="card-title mb-3">
                  <i className="bx bx-package"></i> Versi
                </h5>
                <p
                  className="mb-0"
                  style={{
                    fontSize: "24px",
                    fontWeight: "bold",
                    color: "#696cff",
                  }}
                >
                  v1.0.0
                </p>
              </div>
            </div>
            <div className="card mb-3">
              <div className="card-body">
                <h5 className="card-title mb-3">
                  <i className="bx bx-calendar"></i> Release Aplikasi
                </h5>
                <p className="mb-0">Tahun Desember 2025</p>
              </div>
            </div>
            <div className="card mb-3">
              <div className="card-body">
                <h5 className="card-title mb-3">
                  <i className="bx bx-building"></i> Mitra
                </h5>
                <p className="mb-0">PT. Delapan Delapan Logistics</p>
              </div>
            </div>
            <div className="card">
              <div className="card-body">
                <h5 className="card-title mb-3">
                  <i className="bx bx-envelope"></i> Dukungan
                </h5>
                <p className="mb-0">
                  <a href="mailto:muhammadrifkifiransah@gmail.com" className="text-primary">
                    muhammadrifkifiransah@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer CTA */}
      <div className="row mt-4">
        <div className="col-lg-12">
          <div className="card bg-primary text-white">
            <div className="card-body text-center py-4">
              <h5 className="card-title mb-2 text-white">Butuh Bantuan?</h5>
              <p className="mb-3">
                Jika Anda memiliki pertanyaan atau membutuhkan bantuan, jangan
                ragu untuk menghubungi tim support kami.
              </p>
              <a
                href="mailto:muhammadrifkifiransah@gmail.com"
                className="btn btn-light btn-sm"
              >
                <i className="bx bx-envelope"></i> Hubungi Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

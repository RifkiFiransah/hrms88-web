import { React, useEffect, useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";

// 🌟 Komponen Utama
export default function DashboardPage() {
  // 🔐 Konstanta & konfigurasi awal
  const id_role = localStorage.getItem("id_role");
  const nama_lengkap = localStorage.getItem("nama_lengkap");
  const [time, setTime] = useState(new Date());
  const [today, setToday] = useState("");

  // Update jam setiap detik
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setToday(getTodayDateID());
  }, []);

  // ✨ Return UI (sementara placeholder)
  return (
    <>
      <div className="row">
        <div className="col-lg-12 mb-4 order-0">
          <div className="card">
            <div className="d-flex align-items-end row">
              <div className="col-sm-10">
                <div className="card-body">
                  <h5 className="card-title text-primary">Good Afternoon,</h5>
                  <h5
                    className="card-title text-primary"
                    style={{ marginTop: "-5px" }}
                  >
                    {nama_lengkap}
                  </h5>
                  <blockquote className="blockquote mt-4">
                    <p className="fw-bold">PT Ligar Ekspedisi Berkah Amanah</p>
                  </blockquote>
                  <figcaption className="blockquote-footer">
                    PT Ligar Ekspedisi Berkah Amanah adalah perusahan disini
                    akan diisi dengan deskripsi dari perusahaan terkait
                  </figcaption>
                </div>
              </div>
              <div className="col-sm-2 text-center">
                <div className="card-body pb-0 px-0 px-md-4">
                  <img
                    aria-label="dsahboard icon image"
                    src="/assets/img/illustrations/joni5.png"
                    height="180px"
                    alt="View Badge User"
                    data-app-dark-img="illustrations/joni5.png"
                    data-app-light-img="illustrations/joni5.png"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row d-block d-md-block">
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
                {[1, 2, 3, 4].map((item, index) => (
                  <div
                    key={index}
                    style={{
                      minWidth: "350px", // lebar minimum tiap slide
                      marginRight: "12px", // jarak antar card
                    }}
                  >
                    <div
                      className="card"
                      style={{
                        backgroundImage:
                          "url('/assets/img/illustrations/samplebanner.png')",
                        backgroundSize: "100% 100%",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        height: "150px",
                        borderRadius: "12px",
                        width: "350px",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        className="card-body d-flex align-items-end d-none"
                        style={{ color: "white" }}
                      >
                        Slide {item}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="d-block d-sm-none mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <div
                className="overflow-auto"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 90px)", //
                  gridAutoRows: "auto",
                }}
              >
                {[
                  {
                    label: "Absensi",
                    icon: "bx bx-id-card",
                    color: "text-success",
                    link: "absensi-karyawan",
                  },
                  {
                    label: "Cuti/Izin",
                    icon: "bx bx-user-x",
                    color: "text-warning",
                    link: "cuti-izin-karyawan",
                  },
                  {
                    label: "Report",
                    icon: "bx bx-file",
                    color: "text-info",
                    link: "report-karyawan",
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
    </>
  );
}

function getTodayDateID() {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0"); // menambahkan 0 di depan jika < 10
  const month = String(today.getMonth() + 1).padStart(2, "0"); // bulan mulai dari 0
  const year = today.getFullYear();

  return `${day}/${month}/${year}`;
}

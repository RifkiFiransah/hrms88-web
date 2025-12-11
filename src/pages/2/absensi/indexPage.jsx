import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./Absensi.css";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";

const formatDateLocal = (date) => {
  const year = date.getFullYear();
  const month = `0${date.getMonth() + 1}`.slice(-2);
  const day = `0${date.getDate()}`.slice(-2);
  return `${year}-${month}-${day}`;
};

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const FILE_BASE_URL = import.meta.env.VITE_FILE_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan = localStorage.getItem("id_karyawan");
  const [previewImage, setPreviewImage] = useState(null);
  const [showModalAbsensiMasuk, setShowModalAbsensiMasuk] = useState(false);
  const [showModalAbsensiPulang, setShowModalAbsensiPulang] = useState(false);
  const [dataJadwal, setDataJadwal] = useState(null);
  const [dataAbsensiHariIni, setDataAbsensiHariIni] = useState(null);
  const [absensiData, setAbsensiData] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentDate, setCurrentDate] = useState(new Date());
  const [countStatus, setCountStatus] = useState({
    telat: 0,
    izin_cuti: 0,
    tidak_absen: 0,
    tidak_telat: 0,
  });

  const fetchJadwalHariIni = async (date) => {
    let loadingTimeout;
    let loadingShown = false;

    // Format tanggal sesuai parameter date (Date object)
    const tanggal = String(date.getDate()).padStart(2, "0");
    const bulan = String(date.getMonth() + 1).padStart(2, "0");
    const tahun = date.getFullYear();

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
      console.log("data: ", response.data.data);
      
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

  const fetchAbsensiHariIni = async (date) => {
    let loadingTimeout;
    let loadingShown = false;

    const formatDateLocal = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    const formattedDate = formatDateLocal(date);

    try {
      loadingTimeout = setTimeout(() => {
        loadingShown = true;
        Swal.fire({
          title: "Mohon tunggu...",
          text: "Sedang memuat absensi",
          allowOutsideClick: false,
          didOpen: () => Swal.showLoading(),
        });
      }, 1000);

      const response = await axios.get(
        `${API_BASE_URL}/absensi-cek/${id_karyawan}/${formattedDate}`,
        { headers: { Authorization: token } }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      if (response.data && response.data.data) {
        setDataAbsensiHariIni(response.data.data);
      } else {
        setDataAbsensiHariIni(null);
      }
    } catch (error) {
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat memuat absensi",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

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
        console.log("Absensi Bulan: ", response.data.data);
        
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
      // console.log(item.jam_masuk);
      
      // const status = item.status;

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
    if (token && id_karyawan && !selectedDate) {
      setSelectedDate(new Date());
    }
  }, [token, id_karyawan, selectedDate]);

  useEffect(() => {
    if (token && id_karyawan && selectedDate) {
      fetchJadwalHariIni(selectedDate);
      fetchAbsensiHariIni(selectedDate);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, id_karyawan, selectedDate]);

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

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const handleActiveStartDateChange = ({ activeStartDate, view }) => {
    if (view === "month") {
      setCurrentDate(activeStartDate);
    }
  };

  return (
    <div className="row">
      <div className="col-lg-12 mb-4">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">Data Absensi</span>
          </div>
        </div>
      </div>

      <div className="col-lg-12 mb-3">
        <div className="absensi-calendar">
          <Calendar
            locale="id-ID"
            onChange={handleDateChange}
            value={selectedDate}
            onActiveStartDateChange={handleActiveStartDateChange}
            tileClassName={({ date, view }) => {
              if (view === "month") {
                const formatted = formatDateLocal(date);
                const found = absensiData.find(
                  (item) => item.tanggal === formatted
                );
                if (found) {
                  const statusLower = found.status;
                  // const statusLower = found.status.toLowerCase();
                  if (statusLower === "hadir") return "absen-hadir";
                  if (["izin", "cuti", "cuti/izin"].includes(statusLower))
                    return "absen-izin";
                  if (statusLower === "alpha") return "absen-alpha";
                  if (statusLower === "telat") return "absen-telat";
                }
              }
              return null;
            }}
          />
        </div>
      </div>

      <div className="col-lg-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">
              Riwayat Absensi Bulan Ini
            </span>
          </div>
        </div>
      </div>

      <div className="col-lg-3 col-md-3 col-sm-6 mb-3">
        <div className="kotak-hadir">
          TEPAT WAKTU : <span>{countStatus.tidak_telat}</span>
        </div>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-6 mb-3">
        <div className="kotak-telat">
          TELAT ABSEN : <span>{countStatus.telat}</span>
        </div>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-6 mb-3">
        <div className="kotak-izin">
          IZIN ABSEN: <span>{countStatus.izin_cuti}</span>
        </div>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-6 mb-3">
        <div className="kotak-alfa">
          TIDAK ABSEN : <span>{countStatus.tidak_absen}</span>
        </div>
      </div>

      <div className="col-lg-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">
              Riwayat Absensi {selectedDate.toLocaleDateString("id-ID")}
            </span>
          </div>
        </div>
      </div>

      <div className="col-12">
        <div className="table-responsive text-nowrap">
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: "5px" }}>No</th>
                <th style={{ width: "10px" }}>Absensi</th>
                <th style={{ width: "10px" }}>Tanggal</th>
                <th style={{ width: "10px" }}>Jadwal Jam</th>
                <th style={{ width: "10px" }}>Absensi Jam</th>
                <th style={{ width: "10px" }}>Keterangan</th>
                <th style={{ width: "10px" }} className="text-center">
                  Foto Absensi
                </th>
                <th>Catatan</th>
              </tr>
            </thead>
            <tbody className="table-border-bottom-0">
              {dataAbsensiHariIni && (
                <>
                  {/* ABSENSI MASUK */}
                  <tr>
                    <td>1</td>
                    <td>Absensi Masuk</td>
                    <td>
                      {dataAbsensiHariIni.tanggal
                        ? new Date(
                            dataAbsensiHariIni.tanggal
                          ).toLocaleDateString("id-ID")
                        : "-"}
                    </td>
                    <td>
                      {dataJadwal?.jam_masuk
                        ? (() => {
                            const [hours, minutes, seconds = "00"] =
                            // const [hours, minutes] =
                              dataJadwal.jam_masuk.split(":");
                            return `${hours}:${minutes}:${seconds} WIB`;
                            // return `${hours}:${minutes} WIB`;
                          })()
                        : "-"}
                    </td>
                    <td>
                      {dataAbsensiHariIni?.jam_masuk
                        ? (() => {
                            const [hours, minutes, seconds] =
                            // const [hours, minutes] =
                              dataAbsensiHariIni.jam_masuk.split(":");
                            return `${hours}:${minutes}:${seconds} WIB`;
                            // return `${hours}:${minutes} WIB`;
                          })()
                        : "-"}
                    </td>
                    <td>
                      {dataJadwal?.jam_masuk && dataAbsensiHariIni?.jam_masuk
                        ? (() => {
                            // const toSeconds = (time) => {
                            //   const [h, m, s] = time.split(":").map(Number);
                            //   return h * 3600 + m * 60 + s;
                            // };
                            // const toHours = (time) => {
                            //   const [h, m, s = "0"] = time.split(":").map(Number);
                            //   return h + m / 60 + s / 3600;
                            // }
                            // const toMinutes = (time) => {
                            //   const [h, m, s = "0"] = time.split(":").map(Number);
                            //   return h * 60 + m + s / 60;
                            // }
                            // return toMinutes(dataAbsensiHariIni.jam_masuk) < toMinutes(dataJadwal.jam_masuk) && toHours(dataJadwal.jam_masuk) < toHours(dataAbsensiHariIni.jam_masuk) ?
                            //   "Tepat Waktu"
                            //   : toMinutes(dataJadwal.jam_masuk) < toMinutes(dataJadwal.jam_masuk) && toHours(dataJadwal.jam_masuk) < toHours(dataAbsensiHariIni.jam_masuk)
                              // ? "Terlambat"
                            //   : "Tepat Waktu";
                            const jadwalHours = dataJadwal.jam_masuk.split(":")[0];
                            const absenHours = dataAbsensiHariIni.jam_masuk.split(":")[0];
                            // const jadwalMinutes = dataJadwal.jam_masuk.split(":")[1];
                            const absenMinutes = dataAbsensiHariIni.jam_masuk.split(":")[1];

                            if (absenHours > jadwalHours) {
                              return "Terlambat";
                            // } else if (absenHours > jadwalHours && absenMinutes > jadwalMinutes) {
                            // } else if (absenHours > jadwalHours) {
                            //   return "Terlambat ";
                            } else {
                              if (absenHours === jadwalHours && absenMinutes > 30) {
                                return "Terlambat";
                              }
                              return "Tepat Waktu";
                            }
                          })()
                        : "-"}
                    </td>
                    <td className="text-center">
                      {dataAbsensiHariIni?.foto_masuk ? (
                        <button
                          className="btn btn-link"
                          onClick={() => {
                            setPreviewImage(
                              `${FILE_BASE_URL}/${dataAbsensiHariIni.foto_masuk}`
                            );
                            setShowModalAbsensiMasuk(true);
                          }}
                        >
                          Lihat Gambar
                        </button>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>{dataAbsensiHariIni.keterangan_masuk || "-"}</td>
                  </tr>

                  {/* ABSENSI PULANG */}
                  <tr>
                    <td>2</td>
                    <td>Absensi Pulang</td>
                    <td>
                      {dataAbsensiHariIni.tanggal
                        ? new Date(
                            dataAbsensiHariIni.tanggal
                          ).toLocaleDateString("id-ID")
                        : "-"}
                    </td>
                    <td>
                      {dataJadwal?.jam_pulang
                        ? (() => {
                            const [hours, minutes, seconds = "00"] =
                              dataJadwal.jam_pulang.split(":");
                            return `${hours}:${minutes}:${seconds} WIB`;
                          })()
                        : "-"}
                    </td>
                    <td>
                      {dataAbsensiHariIni?.jam_pulang
                        ? (() => {
                            const [hours, minutes, seconds] =
                              dataAbsensiHariIni.jam_pulang.split(":");
                            return `${hours}:${minutes}:${seconds} WIB`;
                          })()
                        : "-"}
                    </td>
                    <td>
                      {dataJadwal?.jam_pulang && dataAbsensiHariIni?.jam_pulang
                        ? (() => {
                            // const toSeconds = (time) => {
                            //   const [h, m, s] = time.split(":").map(Number);
                            //   return h * 3600 + m * 60 + s;
                            // };

                            // const jadwalSec = toSeconds(dataJadwal.jam_pulang);
                            // const absenSec = toSeconds(
                            //   dataAbsensiHariIni.jam_pulang
                            // );
                            // const toHours = (time) => {
                            //   const [h, m, s = "0"] = time.split(":").map(Number);
                            //   return h + m / 60 + s / 3600;
                            // }
                            // const toMinutes = (time) => {
                            //   const [h, m, s = "0"] = time.split(":").map(Number);
                            //   return h * 60 + m + s / 60;
                            // }
                            const jadwalHours = dataJadwal.jam_pulang.split(":")[0];
                            const absenHours = dataAbsensiHariIni.jam_pulang.split(":")[0];
                            // const jadwalMinutes = dataJadwal.jam_pulang.split(":")[1];
                            // const absenMinutes = dataAbsensiHariIni.jam_pulang.split(":")[1]; 

                            if (absenHours < jadwalHours ) {
                              return "Pulang Cepat";
                            // } else if (absenHours > jadwalHours && absenMinutes > jadwalMinutes) {
                            } else if (absenHours > jadwalHours) {
                              return "Lembur ";
                            } else {
                              return "Sesuai Jadwal";
                            }
                          })()
                        : "-"}
                    </td>
                    <td className="text-center">
                      {dataAbsensiHariIni?.foto_pulang ? (
                        <button
                          className="btn btn-link"
                          onClick={() => {
                            setPreviewImage(
                              `${FILE_BASE_URL}/${dataAbsensiHariIni.foto_pulang}`
                            );
                            setShowModalAbsensiPulang(true);
                          }}
                        >
                          Lihat Gambar
                        </button>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>{dataAbsensiHariIni.keterangan_pulang || "-"}</td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
          {showModalAbsensiMasuk && (
            <div className="modal fade show" style={{ display: "block" }}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h6 className="modal-title">Foto Absensi Masuk</h6>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setShowModalAbsensiMasuk(false)}
                    ></button>
                  </div>
                  <div className="modal-body text-center">
                    {previewImage && (
                      <img
                        src={previewImage}
                        alt="Foto Masuk"
                        className="img-fluid"
                        style={{
                          width: "100%",
                          objectFit: "contain",
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
          {showModalAbsensiPulang && (
            <div className="modal fade show" style={{ display: "block" }}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h6 className="modal-title">Foto Absensi Pulang</h6>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setShowModalAbsensiPulang(false)}
                    ></button>
                  </div>
                  <div className="modal-body text-center">
                    {previewImage && (
                      <img
                        src={previewImage}
                        alt="Foto Pulang"
                        className="img-fluid"
                        style={{ width: "100%", objectFit: "contain" }}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IndexPage;

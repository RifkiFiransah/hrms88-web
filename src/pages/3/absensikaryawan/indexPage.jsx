import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./Absensi.css";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";

function formatDateLocal(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const FILE_BASE_URL = import.meta.env.VITE_FILE_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan = localStorage.getItem("id_karyawan");
  const [previewImage, setPreviewImage] = useState(null);
  const [showModalAbsensiMasuk, setShowModalAbsensiMasuk] = useState(false);
  const [showModalAbsensiPulang, setShowModalAbsensiPulang] = useState(false);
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

  const fetchAbsensiHariIni = async (date) => {
    const tahun = date.getFullYear();
    const bulan = String(date.getMonth() + 1).padStart(2, "0");
    const tanggal = String(date.getDate()).padStart(2, "0");

    console.log({ tanggal, bulan, tahun });

    const response = await axios.get(
      `${API_BASE_URL}/absensi-harian/${tanggal}/${bulan}/${tahun}`,
      { headers: { Authorization: token } }
    );

    console.log("Response Absensi Hari Ini:", response.data.data);

    setAbsensiData(response.data.data || []);

    const data = response.data.data || [];

    const counter = {
      telat: 0,
      izin_cuti: 0,
      tidak_absen: 0,
      tidak_telat: 0,
    };

    data.forEach((item) => {
      const statusMasuk = item.status_masuk?.toUpperCase();

      if (statusMasuk === "TELAT") {
        counter.telat += 1;
      } else if (["IZIN", "CUTI"].includes(statusMasuk)) {
        counter.izin_cuti += 1;
      } else if (statusMasuk === "ALFA") {
        counter.tidak_absen += 1;
      } else if (statusMasuk === "TEPAT WAKTU") {
        counter.tidak_telat += 1;
      }
    });

    setCountStatus(counter);
    console.log("Response Cek Absensi:", data);
  };

  useEffect(() => {
    if (token && id_karyawan && !selectedDate) {
      setSelectedDate(new Date());
    }
  }, [token, id_karyawan, selectedDate]);

  useEffect(() => {
    if (token && id_karyawan && selectedDate) {
      fetchAbsensiHariIni(selectedDate);
    }
  }, [token, id_karyawan, selectedDate]);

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
            <span className="menu-header-text fs-6">
              Riwayat Absensi Karyawan
            </span>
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
              Riwayat Absensi {selectedDate.toLocaleDateString("id-ID")}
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
        <div className="table-responsive text-nowrap">
          <table className="table">
            <thead>
              <tr style={{ cursor: "pointer" }}>
                <th style={{ width: "5px" }}>No</th>
                <th style={{ width: "20px" }}>Karyawan</th>
                <th style={{ width: "20px" }}>Status Absensi</th>
                <th style={{ width: "20px" }}>Foto Masuk</th>
                <th style={{ width: "20px" }}>Foto Pulang</th>
              </tr>
            </thead>
            <tbody className="table-border-bottom-0">
              {absensiData.length > 0 ? (
                absensiData.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.nama}</td>
                    <td>{item.status_masuk || "-"}</td>
                    <td className="text-center">
                      {item?.foto_masuk ? (
                        <button
                          className="btn btn-link"
                          onClick={() => {
                            setPreviewImage(
                              `${FILE_BASE_URL}/${item.foto_masuk}`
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
                    <td className="text-center">
                      {item?.foto_pulang ? (
                        <button
                          className="btn btn-link"
                          onClick={() => {
                            setPreviewImage(
                              `${FILE_BASE_URL}/${item.foto_pulang}`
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
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center">
                    Tidak ada data absensi
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {showModalAbsensiMasuk && (
            <div className="modal fade show" style={{ display: "block" }}>
              <div className="modal-dialog modal-dialog-centered modal-xl">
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
              <div className="modal-dialog modal-dialog-centered modal-xl">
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

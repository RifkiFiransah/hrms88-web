import AbsensiMap from "../../../components/leaflet/absensiMap";
import axios from "axios";
import PropTypes from "prop-types";
import { useState, useRef, useEffect } from "react";
import Swal from "sweetalert2";
import Webcam from "react-webcam";

const PulangPage = ({ handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const FILE_BASE_URL = import.meta.env.VITE_FILE_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan = localStorage.getItem("id_karyawan");
  const nama_lengkap = localStorage.getItem("nama_lengkap");
  const nama_kantor = localStorage.getItem("nama_kantor");
  const nama_gudang = localStorage.getItem("nama_gudang");
  const nama_unit = localStorage.getItem("nama_unit");

  const [dataJadwal, setDataJadwal] = useState(null);
  const [dataAbsensiHariIni, setDataAbsensiHariIni] = useState(null);
  const [dataKinerjaHariIni, setDataKinerjaHariIni] = useState(null);
  const [bolehAbsen, setBolehAbsen] = useState(false);
  const [isLembur, setIsLembur] = useState(false);
  const [absensiFetched, setAbsensiFetched] = useState(false);

  const webcamRef = useRef(null);
  const [image, setImage] = useState(null);
  const [userPosition, setUserPosition] = useState({});
  const [distance, setDistance] = useState(null);
  const [canAbsen, setCanAbsen] = useState(false);
  const [address, setAddress] = useState("");
  const [keterangan, setKeterangan] = useState("");
  const [finalBlob, setFinalBlob] = useState(null);
  const kantorLatitude = parseFloat(localStorage.getItem("gudang_latitude"));
  const kantorLongitude = parseFloat(localStorage.getItem("gudang_longitude"));

  const coordsReady =
    Number.isFinite(kantorLatitude) &&
    Number.isFinite(kantorLongitude) &&
    Number.isFinite(userPosition.lat) &&
    Number.isFinite(userPosition.lng);

  const videoConstraints = {
    // width: 400,
    // height: 600,
    facingMode: "user",
  };

  // ambil lokasi user
  useEffect(() => {
    const kantorLat = parseFloat(localStorage.getItem("gudang_latitude"));
    const kantorLng = parseFloat(localStorage.getItem("gudang_longitude"));

    if (!Number.isFinite(kantorLatitude) || !Number.isFinite(kantorLongitude)) {
      Swal.fire({
        icon: "error",
        title: "Lokasi kantor tidak ditemukan",
        text: "Silakan atur lokasi kantor terlebih dahulu di pengaturan.",
      });
      return;
    }

    if (!kantorLat || !kantorLng) {
      Swal.fire({
        icon: "error",
        title: "Lokasi kantor tidak ditemukan",
        text: "Silakan atur lokasi kantor terlebih dahulu di pengaturan.",
      });
      return;
    }

    if (!navigator.geolocation) {
      Swal.fire({
        icon: "error",
        title: "Browser tidak mendukung geolocation",
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;

        setUserPosition({ lat: userLat, lng: userLng });

        const calculatedDistance = getDistanceFromLatLonInMeters(
          userLat,
          userLng,
          kantorLat,
          kantorLng,
        );

        setDistance(calculatedDistance);
        const inRange = calculatedDistance <= 60;
        setCanAbsen(inRange);

        // Alert jika di luar jangkauan
        if (!inRange) {
          Swal.fire({
            icon: "warning",
            title: "Di Luar Jangkauan",
            html: `
              <p>Anda berada <strong>${Math.round(
                calculatedDistance,
              )} meter</strong> dari kantor/gudang.</p>
              <p>Anda harus berada dalam radius <strong>60 meter</strong> untuk melakukan absensi.</p>
            `,
            confirmButtonText: "Mengerti",
            confirmButtonColor: "#d33",
          });
        }
      },
      (error) => {
        Swal.fire({
          icon: "error",
          title: "Gagal mendapatkan lokasi",
          text: error.message,
        });
      },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // reverse geocode
  useEffect(() => {
    const fetchAddress = async () => {
      if (userPosition.lat && userPosition.lng) {
        try {
          const res = await axios.get(
            `https://nominatim.openstreetmap.org/reverse?lat=${userPosition.lat}&lon=${userPosition.lng}&format=json`,
          );
          setAddress(res.data.display_name);
        } catch {
          setAddress("Alamat tidak ditemukan");
        }
      }
    };
    fetchAddress();
  }, [userPosition]);

  // capture foto
  const capture = async () => {
    // Validasi lokasi sebelum ambil foto
    if (!canAbsen) {
      Swal.fire({
        icon: "error",
        title: "Tidak Bisa Absen",
        html: `
          <p>Anda berada di luar jangkauan kantor/gudang.</p>
          <p>Jarak Anda: <strong>${Math.round(distance)} meter</strong></p>
          <p>Maksimal jarak: <strong>60 meter</strong></p>
        `,
        confirmButtonColor: "#d33",
      });
      return;
    }

    const imageSrc = webcamRef.current.getScreenshot();
    const res = await fetch(imageSrc);
    const blob = await res.blob();
    const file = new File([blob], "preview.jpg", { type: "image/jpeg" });

    const metadata = {
      kategori: "Pulang",
      nama_lengkap,
      nama_gudang,
      nama_unit,
      nama_kantor,
      tanggal: new Date(),
      jam: new Date().toLocaleTimeString("id-ID"),
      alamat: address,
    };

    const watermarkedBlob = await resizeAndWatermarkImage(file, metadata);

    // simpan blob untuk submit
    setFinalBlob(watermarkedBlob);

    // convert blob → base64 untuk preview
    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result);
    reader.readAsDataURL(watermarkedBlob);
  };

  const resetCapture = () => setImage(null);

  const getDistanceFromLatLonInMeters = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const resizeAndWatermarkImage = (file, metadata) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      const reader = new FileReader();
      reader.onload = (e) => {
        img.onload = () => {
          try {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            const ratio = Math.min(600 / img.width, 800 / img.height);
            canvas.width = img.width * ratio;
            canvas.height = img.height * ratio;

            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            const wmHeight = 140;
            ctx.fillStyle = "rgba(0,0,0,0.7)";
            ctx.fillRect(0, canvas.height - wmHeight, canvas.width, wmHeight);

            ctx.fillStyle = "white";
            ctx.font = "14px Arial";
            const baseY = canvas.height - wmHeight + 25;
            ctx.fillText(
              `${metadata.kategori} ${metadata.nama_lengkap}`,
              10,
              baseY,
            );
            ctx.fillText(
              `${metadata.nama_gudang} (${metadata.nama_unit})`,
              10,
              baseY + 20,
            );
            ctx.fillText(metadata.nama_kantor, 10, baseY + 40);
            ctx.fillText(
              `${metadata.tanggal.toLocaleDateString("id-ID")}, ${
                metadata.jam
              } WIB`,
              10,
              baseY + 60,
            );
            wrapText(
              ctx,
              `Alamat ${metadata.alamat}`,
              10,
              baseY + 80,
              canvas.width - 20,
              18,
            );

            canvas.toBlob((blob) => resolve(blob), "image/jpeg", 0.8);
          } catch (err) {
            reject(err);
          }
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });

  const wrapText = (ctx, text, x, y, maxWidth, lineHeight) => {
    const words = text.split(" ");
    let line = "";
    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + " ";
      if (ctx.measureText(testLine).width > maxWidth && i > 0) {
        ctx.fillText(line, x, y);
        line = words[i] + " ";
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, y);
  };

  const formatCoordinate = (value, fractionDigits = 6) =>
    Number.isFinite(value) ? value.toFixed(fractionDigits) : "-";

  const handleSubmit = async () => {
    if (!finalBlob) {
      Swal.fire("Error", "Silakan ambil foto dulu", "error");
      return;
    }

    // Validasi keterangan jika lembur
    if (isLembur && !keterangan.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Keterangan Wajib Diisi",
        text: "Anda melakukan lembur, mohon isi keterangan lembur.",
      });
      return;
    }

    const processedFile = new File([finalBlob], "absensi-pulang.jpg", {
      type: "image/jpeg",
    });

    const now = new Date();
    const tanggalFormatted = now.toISOString().split("T")[0];
    const jam = now.toTimeString().split(" ")[0];

    const formData = new FormData();
    formData.append("foto_pulang", processedFile);
    formData.append("id_karyawan", id_karyawan || "");
    formData.append("tanggal_pulang", tanggalFormatted);
    formData.append("jam_pulang", jam);
    formData.append("lokasi_pulang_lat", userPosition?.lat || "");
    formData.append("lokasi_pulang_long", userPosition?.lng || "");
    formData.append("keterangan_pulang", isLembur ? keterangan.trim() : "");
    formData.append("updated_by", id_karyawan || "");

    console.log("id_absensi : ", dataAbsensiHariIni?.id_absensi);
    console.log(
      "formData : ",
      formData.forEach((v, k) => console.log(k, v)),
    );
    try {
      const response = await fetch(
        `${API_BASE_URL}/absensi-pulang/${dataAbsensiHariIni?.id_absensi}`,
        {
          method: "PUT",
          body: formData,
          headers: { Authorization: token },
        },
      );

      const result = await response.json();
      if (!response.ok) throw new Error(result.message);

      Swal.fire({
        title: "Berhasil",
        text: "Data absensi pulang hari ini berhasil ditambahkan",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      }).then(() => {
        fetchAbsensiHariIni();
      });

      setImage(null);
      setFinalBlob(null); // reset biar bersih
    } catch (err) {
      Swal.fire("Error", "Gagal menyimpan absensi pulang", "error");

      console.error(err);
    }
  };

  const fetchAbsensiHariIni = async () => {
    const formattedDate = new Date().toISOString().split("T")[0];
    setAbsensiFetched(false);
    try {
      const res = await axios.get(
        `${API_BASE_URL}/absensi-cek/${id_karyawan}/${formattedDate}`,
        { headers: { Authorization: token } },
      );
      // console.log("data absensi hari karyawan", res);

      setDataAbsensiHariIni(res.data?.data || null);
    } catch (err) {
      console.error(err);
    } finally {
      setAbsensiFetched(true);
    }
  };

  const fetchKinerjaHariIni = async () => {
    const formattedDate = new Date().toISOString().split("T")[0];
    try {
      const res = await axios.get(
        `${API_BASE_URL}/kinerja/hari-ini/${id_karyawan}/${formattedDate}`,
        { headers: { Authorization: token } },
      );
      // console.log("data kinerja", res);

      setDataKinerjaHariIni(res.data || null);
    } catch (err) {
      console.error("Error fetchKinerjaHariIni:", err);
    }
  };

  // cek jadwal
  useEffect(() => {
    const fetchJadwal = async () => {
      const today = new Date();
      const tanggal = String(today.getDate()).padStart(2, "0");
      const bulan = String(today.getMonth() + 1).padStart(2, "0");
      const tahun = today.getFullYear();
      try {
        const res = await axios.get(
          `${API_BASE_URL}/jadwal-shift/${id_karyawan}/${tanggal}/${bulan}/${tahun}`,
          { headers: { Authorization: token } },
        );
        // console.log("data jadwal:", res);

        setDataJadwal(res.data?.data || null);
      } catch (err) {
        console.error(err);
      }
    };
    if (token && id_karyawan) {
      fetchJadwal();
      fetchAbsensiHariIni();
      fetchKinerjaHariIni();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, id_karyawan]);

  const normalizeOvernightTime = (target, reference) => {
    const twelveHours = 12 * 60 * 60 * 1000;
    const delta = target.getTime() - reference.getTime();

    if (delta > twelveHours) {
      target.setDate(target.getDate() - 1);
    } else if (delta < -twelveHours) {
      target.setDate(target.getDate() + 1);
    }

    return target;
  };

  const isWithinAbsenRange = (jamString, beforeHours, afterHours) => {
    if (!jamString) return false;

    const [jam, menit] = jamString.split(":").map(Number);
    const now = new Date();
    const jamTarget = normalizeOvernightTime(
      new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        jam,
        menit,
        0,
        0,
      ),
      now,
    );

    const startTime = new Date(jamTarget);
    startTime.setHours(startTime.getHours() - beforeHours);

    const endTime = new Date(jamTarget);
    endTime.setHours(endTime.getHours() + afterHours);

    return now >= startTime && now <= endTime;
  };

  const checkIfLembur = (jamPulangString) => {
    if (!jamPulangString) return false;

    const [jam, menit] = jamPulangString.split(":").map(Number);
    const now = new Date();
    const jamPulang = normalizeOvernightTime(
      new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        jam,
        menit,
        0,
        0,
      ),
      now,
    );

    const batasLembur = new Date(jamPulang);
    batasLembur.setHours(batasLembur.getHours() + 2);

    return now > batasLembur;
  };

  useEffect(() => {
    if (!absensiFetched) return;

    if (
      dataJadwal?.jam_pulang &&
      dataAbsensiHariIni &&
      !dataAbsensiHariIni.jam_pulang
    ) {
      const cekBoleh = isWithinAbsenRange(dataJadwal.jam_pulang, 0, 5);
      const lembur = checkIfLembur(dataJadwal.jam_pulang);

      console.log("cek absensi : ", cekBoleh);

      setBolehAbsen(cekBoleh);
      setIsLembur(lembur);

      if (!cekBoleh) {
        Swal.fire({
          title: "Tidak Bisa Absen",
          html: `
            <p>Absen pulang hanya boleh dilakukan antara:</p>
            <p><strong>${dataJadwal.jam_pulang} - ${addHours(
              dataJadwal.jam_pulang,
              4,
            )}</strong></p>
            <p class="text-muted small mt-2">Jam pulang shift: ${
              dataJadwal.jam_pulang
            }</p>
          `,
          icon: "warning",
          timer: 3000,
          showConfirmButton: false,
        });
      } else if (lembur) {
        Swal.fire({
          title: "Anda Lembur",
          html: `
            <p>Jam pulang shift: <strong>${dataJadwal.jam_pulang}</strong></p>
            <p class="text-info">Anda pulang melewati jam shift + 2 jam.</p>
            <p class="text-warning">Mohon isi keterangan lembur Anda.</p>
          `,
          icon: "info",
          confirmButtonText: "Mengerti",
          confirmButtonColor: "#696cff",
        });
      }
    }

    if (dataAbsensiHariIni?.jam_pulang) {
      setBolehAbsen(false);
      setAbsensiFetched(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataJadwal, dataAbsensiHariIni, absensiFetched]);

  const addHours = (jamString, h) => {
    const [jam, menit] = jamString.split(":").map(Number);
    const d = new Date();
    d.setHours(jam + h, menit, 0, 0);
    return d.toTimeString().slice(0, 5);
  };

  return (
    <div className="row">
      <div className="col-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">Absensi Pulang</span>
          </div>
        </div>
      </div>

      <div className="col-12 mb-3">
        Klik{" "}
        <button className="fw-bold btn btn-link p-0" onClick={handleBackClick}>
          disini
        </button>{" "}
        untuk kembali ke menu Utama.
      </div>

      {/* Info Status */}
      <div className="col-12 mb-3">
        <div
          className="alert alert-info d-flex align-items-center"
          role="alert"
        >
          <i className="bx bx-info-circle fs-4 me-2"></i>
          <div>
            {dataJadwal && (
              <div>
                <strong>Jadwal Shift Anda:</strong> {dataJadwal.jam_masuk} -{" "}
                {dataJadwal.jam_pulang}
                <br />
                <small className="text-muted">
                  Waktu absensi pulang: {dataJadwal.jam_pulang} -{" "}
                  {addHours(dataJadwal.jam_pulang, 4)}
                </small>
              </div>
            )}
            {distance !== null && (
              <div className="mt-2">
                <strong>Jarak Anda dari Kantor:</strong>{" "}
                <span className={canAbsen ? "text-success" : "text-danger"}>
                  {Math.round(distance)} meter
                </span>
                {!canAbsen && (
                  <small className="d-block text-danger">
                    Maksimal jarak: 60 meter
                  </small>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {coordsReady && (
        <>
          <div className="col-12 mb-3">
            <AbsensiMap
              userLat={userPosition.lat}
              userLng={userPosition.lng}
              kantorLat={kantorLatitude}
              kantorLng={kantorLongitude}
              radius={60}
            />
          </div>
          <div className="col-12 mb-3">
            <div className="card shadow-sm border-0">
              <div className="card-body p-3">
                <h6 className="card-title mb-2">Preview Jarak Aktual</h6>
                <dl className="row mb-0 small">
                  <dt className="col-4">Koordinat Kantor</dt>
                  <dd className="col-8 mb-2">
                    {formatCoordinate(kantorLatitude)},{" "}
                    {formatCoordinate(kantorLongitude)}
                  </dd>
                  <dt className="col-4">Koordinat Anda</dt>
                  <dd className="col-8 mb-2">
                    {formatCoordinate(userPosition.lat)},{" "}
                    {formatCoordinate(userPosition.lng)}
                  </dd>
                  {typeof distance === "number" && (
                    <>
                      <dt className="col-4">Selisih Derajat</dt>
                      <dd className="col-8 mb-2">
                        ΔLat{" "}
                        {Math.abs(userPosition.lat - kantorLatitude).toFixed(6)}
                        °, ΔLong{" "}
                        {Math.abs(userPosition.lng - kantorLongitude).toFixed(
                          6,
                        )}
                        °
                      </dd>
                      <dt className="col-4">Jarak Meter</dt>
                      <dd className="col-8 fw-semibold">
                        {distance.toFixed(2)} meter
                      </dd>
                    </>
                  )}
                </dl>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="col-lg-12 col-md-12 col-sm-12 mb-3">
        {!dataAbsensiHariIni ? (
          <div className="alert alert-danger text-center">
            Tidak bisa absen pulang karena belum melakukan absensi masuk.
          </div>
        ) : !dataKinerjaHariIni || !dataKinerjaHariIni?.id_rekap ? (
          <div className="alert alert-danger text-center">
            Tidak bisa absen pulang karena belum mengisi kinerja hari ini.
          </div>
        ) : dataAbsensiHariIni?.jam_pulang ? (
          <div className="">
            <div className="text-center">
              <img
                src={`${FILE_BASE_URL}/${dataAbsensiHariIni.foto_pulang}`}
                alt="Foto Absen Pulang"
                className="img-fluid rounded border"
                style={{ maxWidth: "350px" }}
              />
            </div>
            {dataAbsensiHariIni.keterangan_pulang && (
              <div
                className="text-center m-auto mt-3"
                style={{ maxWidth: "800px" }}
              >
                <div className="mb-2">
                  <label className="form-label">
                    Keterangan (wajib diisi):
                  </label>
                  <textarea
                    className="form-control"
                    rows="2"
                    value={dataAbsensiHariIni.keterangan_pulang || ""}
                    // onChange={(e) => setKeterangan(e.target.value)}
                    readOnly
                  ></textarea>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="d-flex justify-content-center">
              {!image ? (
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  videoConstraints={videoConstraints}
                  className="w-100 rounded border" // biar lebar penuh
                  style={{ maxWidth: "500px", aspectRatio: "3/4" }}
                />
              ) : (
                <img
                  src={image}
                  alt="Preview"
                  className="img-fluid rounded border"
                  style={{ maxWidth: "400px" }}
                />
              )}
            </div>

            {/* Keterangan lembur */}
            {isLembur && (
              <div className="col-12 mt-3 mb-3">
                <div className="alert alert-info" role="alert">
                  <i className="bx bx-time fs-4 me-2"></i>
                  <strong>Anda Lembur!</strong> Mohon isi keterangan lembur.
                </div>
                <div className="mb-2">
                  <label className="form-label text-info">
                    Keterangan Lembur (wajib diisi){" "}
                    <span className="text-danger">*</span>
                  </label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={keterangan}
                    onChange={(e) => setKeterangan(e.target.value)}
                    placeholder="Tuliskan alasan lembur Anda..."
                  ></textarea>
                </div>
              </div>
            )}

            <div className="text-center mt-3">
              {!image ? (
                <button
                  className="btn btn-primary w-100 mt-3"
                  onClick={capture}
                  disabled={!bolehAbsen || !canAbsen}
                >
                  {!canAbsen ? (
                    <>
                      <i className="bx bx-error-circle me-2"></i>
                      Di Luar Jangkauan ({Math.round(distance)}m)
                    </>
                  ) : !bolehAbsen ? (
                    <>
                      <i className="bx bx-time me-2"></i>
                      Belum Waktunya Absen
                    </>
                  ) : (
                    <>
                      <i className="bx bx-camera me-2"></i>
                      Ambil Foto
                    </>
                  )}
                </button>
              ) : (
                <div className="d-grid gap-2">
                  <button
                    className="btn btn-warning w-100"
                    onClick={resetCapture}
                  >
                    <i className="bx bx-revision me-2"></i>
                    Ambil Ulang
                  </button>
                  <button
                    className="btn btn-success w-100"
                    onClick={handleSubmit}
                    disabled={isLembur && !keterangan.trim()}
                  >
                    <i className="bx bx-send me-2"></i>
                    Kirim Absensi Pulang
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

PulangPage.propTypes = {
  handleBackClick: PropTypes.func.isRequired,
};

export default PulangPage;

import axios from "axios";
import PropTypes from "prop-types";
import { useState, useRef, useEffect } from "react";
import Swal from "sweetalert2";
import Webcam from "react-webcam";

const MasukPage = ({ handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const FILE_BASE_URL = import.meta.env.VITE_FILE_BASE_URL;
  const token = localStorage.getItem("token");
  // eslint-disable-next-line no-unused-vars
  const id_user = localStorage.getItem("id_user");
  const nama_lengkap = localStorage.getItem("nama_lengkap");
  const nama_kantor = localStorage.getItem("nama_kantor");
  const nama_gudang = localStorage.getItem("nama_gudang");
  const nama_unit = localStorage.getItem("nama_unit");
  const id_karyawan = localStorage.getItem("id_karyawan");
  const [dataJadwal, setDataJadwal] = useState(null);
  const [dataAbsensiHariIni, setDataAbsensiHariIni] = useState(null);
  const [bolehAbsen, setBolehAbsen] = useState(false);

  const webcamRef = useRef(null);
  const [image, setImage] = useState(null);
  const [userPosition, setUserPosition] = useState({});
  // eslint-disable-next-line no-unused-vars
  const [distance, setDistance] = useState(null);
  const [canAbsen, setCanAbsen] = useState(false);
  const [address, setAddress] = useState("");
  const [keterangan, setKeterangan] = useState("");
  const [finalBlob, setFinalBlob] = useState(null);

  const videoConstraints = {
    facingMode: "user",
  };

  // Ambil lokasi user dan hitung jarak
  useEffect(() => {
    const kantorLat = parseFloat(localStorage.getItem("kantor_latitude"));
    const kantorLng = parseFloat(localStorage.getItem("kantor_longitude"));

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
          kantorLng
        );

        setDistance(calculatedDistance);
        setCanAbsen(calculatedDistance <= 60); // 60 meter radius
      },
      (error) => {
        Swal.fire({
          icon: "error",
          title: "Gagal mendapatkan lokasi",
          text: error.message,
        });
      }
    );
  }, []);

  // Reverse geocode (alamat user)
  useEffect(() => {
    const fetchAddress = async () => {
      if (userPosition.lat && userPosition.lng) {
        try {
          const res = await axios.get(
            `https://nominatim.openstreetmap.org/reverse?lat=${userPosition.lat}&lon=${userPosition.lng}&format=json`
          );
          setAddress(res.data.display_name);
        } catch (err) {
          setAddress("Alamat tidak ditemukan");
        }
      }
    };
    fetchAddress();
  }, [userPosition]);

  const capture = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    const res = await fetch(imageSrc);
    const blob = await res.blob();
    const file = new File([blob], "preview.jpg", { type: "image/jpeg" });

    const metadata = {
      kategori: "Masuk",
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

  const resetCapture = () => {
    setImage(null);
  };

  const getDistanceFromLatLonInMeters = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // meter
  };

  const resizeAndWatermarkImage = (file, metadata) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const reader = new FileReader();

      reader.onload = (e) => {
        img.onload = () => {
          try {
            const maxWidth = 600;
            const maxHeight = 800;
            const ratio = Math.min(
              maxWidth / img.width,
              maxHeight / img.height
            );
            const canvasWidth = img.width * ratio;
            const canvasHeight = img.height * ratio;

            const canvas = document.createElement("canvas");
            canvas.width = canvasWidth;
            canvas.height = canvasHeight;
            const ctx = canvas.getContext("2d");

            ctx.drawImage(img, 0, 0, canvasWidth, canvasHeight);

            // area watermark
            const watermarkHeight = 140;
            ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
            ctx.fillRect(
              0,
              canvasHeight - watermarkHeight,
              canvasWidth,
              watermarkHeight
            );

            // teks watermark
            ctx.fillStyle = "white";
            ctx.font = "14px Arial";

            const baseY = canvasHeight - watermarkHeight + 25;
            ctx.fillText(
              `${metadata.kategori} ${metadata.nama_lengkap}`,
              10,
              baseY
            );
            ctx.fillText(
              `${metadata.nama_gudang} (${metadata.nama_unit})`,
              10,
              baseY + 20
            );
            ctx.fillText(`${metadata.nama_kantor}`, 10, baseY + 40);
            ctx.fillText(
              `${metadata.tanggal.toLocaleDateString("id-ID")}, ${
                metadata.jam
              } WIB`,
              10,
              baseY + 60
            );

            wrapText(
              ctx,
              `Alamat ${metadata.alamat}`,
              10,
              baseY + 80,
              canvasWidth - 20,
              18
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
  };

  const wrapText = (ctx, text, x, y, maxWidth, lineHeight) => {
    const words = text.split(" ");
    let line = "";

    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + " ";
      const testWidth = ctx.measureText(testLine).width;

      if (testWidth > maxWidth && i > 0) {
        ctx.fillText(line, x, y);
        line = words[i] + " ";
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, y);
  };

  const handleSubmit = async () => {
    try {
      if (!finalBlob) {
        Swal.fire("Error", "Foto belum diambil", "error");
        return;
      }

      const processedFile = new File([finalBlob], "absensi.jpg", {
        type: "image/jpeg",
      });

      const now = new Date();
      const tanggalFormatted = now.toISOString().split("T")[0];
      const jamFormatted = now.toTimeString().split(" ")[0];

      const formData = new FormData();
      formData.append("foto_masuk", processedFile);
      formData.append("id_karyawan", id_karyawan || "");
      formData.append("tanggal", tanggalFormatted);
      formData.append("jam_masuk", jamFormatted);
      formData.append("lokasi_masuk_lat", userPosition?.lat || "");
      formData.append("lokasi_masuk_long", userPosition?.lng || "");
      formData.append("keterangan_masuk", canAbsen ? "" : keterangan.trim());
      formData.append("created_by", id_karyawan || "");

      const response = await fetch(`${API_BASE_URL}/absensi-masuk`, {
        method: "POST",
        body: formData,
        headers: {
          Authorization: token,
        },
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message);

      Swal.fire({
        title: "Berhasil",
        text: "Data absensi masuk hari ini berhasil ditambahkan",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      }).then(() => {
        fetchAbsensiHariIni();
      });

      setImage(null);
      setFinalBlob(null);
    } catch (error) {
      Swal.fire("Error", "Gagal menyimpan absensi.", "error");
      console.error("Submit error:", error);
    }
  };

  // Helper buat loading
  const showLoading = (text) => {
    Swal.fire({
      title: "Mohon tunggu...",
      text,
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });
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
        showLoading("Sedang memuat jadwal shift");
      }, 800);

      const response = await axios.get(
        `${API_BASE_URL}/jadwal-shift/${id_karyawan}/${tanggal}/${bulan}/${tahun}`,
        { headers: { Authorization: token } }
      );

      setDataJadwal(response.data?.data || null);

      console.log("Jadwal hari ini:", response.data.data);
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

  // Fetch data absensi hari ini
  const fetchAbsensiHariIni = async () => {
    let loadingTimeout;
    let loadingShown = false;

    try {
      loadingTimeout = setTimeout(() => {
        loadingShown = true;
        showLoading("Sedang memuat absensi hari ini");
      }, 800);

      const formattedDate = new Date().toISOString().split("T")[0];
      const response = await axios.get(
        `${API_BASE_URL}/absensi-cek/${id_karyawan}/${formattedDate}`,
        { headers: { Authorization: token } }
      );

      setDataAbsensiHariIni(response.data?.data || null);

      console.log("Absensi hari ini:", response.data.data);
    } catch (error) {
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat memuat absensi",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    } finally {
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
    }
  };

  useEffect(() => {
    if (token && id_karyawan) {
      fetchJadwalHariIni();
      fetchAbsensiHariIni();
    }
  }, [token, id_karyawan]);

  // Helper function
  const isWithinAbsenRange = (jamString, beforeHours, afterHours) => {
    if (!jamString) return false;

    const [jam, menit] = jamString.split(":").map(Number);
    const now = new Date();
    const jamTarget = new Date();
    jamTarget.setHours(jam, menit, 0, 0);

    const startTime = new Date(jamTarget);
    startTime.setHours(startTime.getHours() - beforeHours);

    const endTime = new Date(jamTarget);
    endTime.setHours(endTime.getHours() + afterHours);

    return now >= startTime && now <= endTime;
  };

  useEffect(() => {
    if (dataJadwal && dataJadwal.jam_masuk) {
      const cekBoleh = isWithinAbsenRange(dataJadwal.jam_masuk, 1, 4);
      setBolehAbsen(cekBoleh);

      if (!cekBoleh) {
        Swal.fire({
          title: "Tidak Bisa Absen",
          text: `Absen hanya boleh dari ${dataJadwal.jam_masuk} - ${addHours(
            dataJadwal.jam_masuk,
            4
          )}`,
          icon: "warning",
          timer: 3000, // otomatis hilang
          showConfirmButton: false, // gaada tombol
        });
      }
    }
  }, [dataJadwal]);

  // Helper tambah jam
  const addHours = (jamString, hours) => {
    const [jam, menit] = jamString.split(":").map(Number);
    const date = new Date();
    date.setHours(jam + hours, menit, 0, 0);
    return date.toTimeString().slice(0, 5); // format "HH:MM"
  };

  return (
    <div className="row">
      <div className="col-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">Absensi Masuk</span>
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

      <div className="col-lg-12 col-md-12 col-sm-12 mb-3">
        {dataAbsensiHariIni ? (
          // ✅ Sudah absen → tampilkan foto
          <div className="">
            <div className="text-center">
              <img
                src={`${FILE_BASE_URL}/${dataAbsensiHariIni.foto_masuk}`}
                alt="Foto Absen Masuk"
                className="img-fluid rounded border"
                style={{ maxWidth: "800px" }}
              />
            </div>
            {dataAbsensiHariIni.keterangan_masuk && (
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
                    value={dataAbsensiHariIni.keterangan_masuk}
                    // onChange={(e) => setKeterangan(e.target.value)}
                    readOnly
                  ></textarea>
                </div>
              </div>
            )}
          </div>
        ) : (
          // ✅ Belum absen → kamera & tombol
          <>
            <div className="d-flex justify-content-center">
              {!image ? (
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  videoConstraints={videoConstraints}
                  className="w-100 rounded border" // biar lebar penuh
                  style={{ maxWidth: "500px", aspectRatio: "3/4" }} // biar proporsional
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

            <div className="col-12 mt-3 mb-3">
              {!canAbsen && (
                <div className="mb-2">
                  <label className="form-label">
                    Keterangan (wajib diisi):
                  </label>
                  <textarea
                    className="form-control"
                    rows="2"
                    value={keterangan}
                    onChange={(e) => setKeterangan(e.target.value)}
                  ></textarea>
                </div>
              )}
            </div>

            <div className="text-center mt-3">
              {!image ? (
                <button
                  className="btn btn-primary w-100 mt-3"
                  onClick={capture}
                  disabled={!bolehAbsen}
                >
                  Ambil Foto
                </button>
              ) : (
                <div className="d-grid gap-2">
                  <button
                    className="btn btn-warning w-100 mt-3"
                    onClick={resetCapture}
                  >
                    Ambil Ulang
                  </button>
                  <button
                    className="btn btn-success w-100 mt-3"
                    onClick={handleSubmit}
                    disabled={!canAbsen && !keterangan}
                  >
                    Submit Absensi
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

MasukPage.propTypes = {
  handleBackClick: PropTypes.func.isRequired,
};

export default MasukPage;

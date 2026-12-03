import axios from "axios";
import PropTypes from "prop-types";
import { useState, useRef, useEffect } from "react";
import Swal from "sweetalert2";
import Webcam from "react-webcam";
import AbsensiMap from "../../../components/leaflet/absensiMap";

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
  const kantorLatitude = parseFloat(localStorage.getItem("gudang_latitude"));
  const kantorLongitude = parseFloat(localStorage.getItem("gudang_longitude"));
  const [dataJadwal, setDataJadwal] = useState(null);
  const [dataAbsensiHariIni, setDataAbsensiHariIni] = useState(null);
  const [bolehAbsen, setBolehAbsen] = useState(false);
  const [cutiIzin, setCutiIzin] = useState(false);
  const [hasShownAlert, setHasShownAlert] = useState(false);
  const [jadwalFetched, setJadwalFetched] = useState(false);
  const [absensiFetched, setAbsensiFetched] = useState(false);

  const webcamRef = useRef(null);
  const [image, setImage] = useState(null);
  const [userPosition, setUserPosition] = useState({});
  // eslint-disable-next-line no-unused-vars
  const [distance, setDistance] = useState(null);
  const [canAbsen, setCanAbsen] = useState(false);
  const [address, setAddress] = useState("");
  const [keterangan, setKeterangan] = useState("");
  const [finalBlob, setFinalBlob] = useState(null);
  const [isTelat, setIsTelat] = useState(false);
  const [serverOffset, setServerOffset] = useState(null);
  const [serverTime, setServerTime] = useState(null);
  const coordsReady =
    Number.isFinite(kantorLatitude) &&
    Number.isFinite(kantorLongitude) &&
    Number.isFinite(userPosition.lat) &&
    Number.isFinite(userPosition.lng);

  const videoConstraints = {
    facingMode: "user",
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

  // Ambil lokasi user dan hitung jarak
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

        // Alert jika diluar radius jangkauan
        if (!inRange) {
          Swal.fire({
            icon: "warning",
            title: "Tidak Bisa Absen Masuk",
            html: `
            <p>Anda berada di luar radius jangkauan absensi (kantor/gudang).</p>
            <p>Jarak Anda: ${Math.round(calculatedDistance)} meter.</p>
            <p>Jarak Maksimal: 60 meter.</p>
            `,
            confirmButtonText: "Mengerti",
            confirmButtonColor: "#d33",
            // confirmButtonColor: "#3085d6",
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

  // Reverse geocode (alamat user)
  useEffect(() => {
    const fetchAddress = async () => {
      if (userPosition.lat && userPosition.lng) {
        try {
          const res = await axios.get(
            `https://nominatim.openstreetmap.org/reverse?lat=${userPosition.lat}&lon=${userPosition.lng}&format=json`,
          );
          setAddress(res.data.display_name);
        } catch (err) {
          setAddress("Alamat tidak ditemukan");
        }
      }
    };
    fetchAddress();
  }, [userPosition]);

  useEffect(() => {
    if (serverOffset === null) return;
    const tick = setInterval(() => {
      setServerTime(new Date(Date.now() + serverOffset));
    }, 1_000);
    return () => clearInterval(tick);
  }, [serverOffset]);

  const getServerNow = () =>
    serverOffset === null ? null : new Date(Date.now() + serverOffset);

  const capture = async () => {
    const now = getServerNow();
    if (!now) {
      Swal.fire({
        icon: "error",
        title: "Waktu server belum siap",
        text: "Mohon tunggu hingga sinkronisasi waktu selesai.",
      });
      return;
    }
    // validasi lokasi sebelum ambil foto
    if (!canAbsen) {
      Swal.fire({
        icon: "error",
        title: "Tidak Bisa Ambil Foto",
        html: `
        <p>Anda berada di luar radius jangkauan absensi (kantor/gudang).</p>
        <p>Jarak Anda: ${Math.round(distance)} meter.</p>
        <p>Jarak Maksimal: 60 meter.</p>
        `,
        confirmButtonColor: "#d33",
      });
      return;
    }

    const imageSrc = webcamRef.current.getScreenshot();
    const res = await fetch(imageSrc);
    const blob = await res.blob();
    const file = new File([blob], "preview.jpg", { type: "image/jpeg" });

    // const metadata = {
    //   kategori: "Masuk",
    //   nama_lengkap,
    //   nama_gudang,
    //   nama_unit,
    //   nama_kantor,
    //   tanggal: new Date(),
    //   jam: new Date().toLocaleTimeString("id-ID"),
    //   alamat: address,
    // };

    const formatterDate = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
    });

    const formatterTime = new Intl.DateTimeFormat("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Jakarta",
    });

    const metadata = {
      kategori: "Masuk",
      nama_lengkap,
      nama_gudang,
      nama_unit,
      nama_kantor,
      tanggal: new Date(now),
      jam: formatterTime.format(now),
      alamat: address,
      tanggalDisplay: formatterDate.format(now),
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

  // Perhitungan jarak antara 2 koordinat (Haversine formula)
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
              maxHeight / img.height,
            );
            const canvasWidth = img.width * ratio;
            const canvasHeight = img.height * ratio;

            const canvas = document.createElement("canvas");
            canvas.width = canvasWidth;
            canvas.height = canvasHeight;
            const ctx = canvas.getContext("2d");

            ctx.drawImage(img, 0, 0, canvasWidth, canvasHeight);

            // area watermark
            const watermarkHeight = 150;
            ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
            ctx.fillRect(
              0,
              canvasHeight - watermarkHeight,
              canvasWidth,
              watermarkHeight,
            );

            // teks watermark
            ctx.fillStyle = "white";
            ctx.font = "14px Arial";

            const baseY = canvasHeight - watermarkHeight + 25;
            ctx.fillText(
              `ABSENSI: ${metadata.kategori} - NAMA: ${metadata.nama_lengkap}`,
              10,
              baseY,
            );
            ctx.fillText(
              `${metadata.nama_gudang} - JABATAN (${metadata.nama_unit})`,
              10,
              baseY + 20,
            );
            ctx.fillText(`${metadata.nama_kantor}`, 10, baseY + 40);
            // ctx.fillText(
            //   `${metadata.tanggal.toLocaleDateString("id-ID")}, ${
            //     metadata.jam
            //   } WIB`,
            //   10,
            //   baseY + 60
            // );
            ctx.fillText(
              `${metadata.tanggalDisplay}, ${metadata.jam} WIB`,
              10,
              baseY + 60,
            );
            wrapText(
              ctx,
              `Alamat ${metadata.alamat}`,
              10,
              baseY + 80,
              canvasWidth - 20,
              18,
            );

            // RANGE JARAK DARI LOKASI KANTOR/GUDANG DENGAN LOKASI USER
            const jarakText = distance
              ? `Jarak dari kantor/gudang: ${Math.round(distance)} meter`
              : "Jarak dari kantor/gudang: - meter";
            ctx.fillText(jarakText, 10, baseY + 100);

            // KETERANGAN MISALKAN "DALAM RADIUS" ATAU "LUAR RADIUS"
            // TEXT BERWARNA MERAH JIKA LUAR RADIUS
            ctx.fillStyle = canAbsen ? "white" : "red";
            // TEXT BERWARNA HIJAU JIKA DALAM RADIUS
            if (canAbsen) ctx.fillStyle = "green";
            const ketText = canAbsen
              ? "Status: DALAM RADIUS ABSENSI"
              : "Status: LUAR RADIUS ABSENSI";
            ctx.fillText(ketText, 10, baseY + 120);

            // konversi ke blob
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

  const formatCoordinate = (value, fractionDigits = 6) =>
    Number.isFinite(value) ? value.toFixed(fractionDigits) : "-";

  const handleSubmit = async () => {
    try {
      if (!finalBlob) {
        Swal.fire("Error", "Foto belum diambil", "error");

        return;
      }

      if (isTelat && keterangan.trim() === "") {
        Swal.fire(
          "Error",
          "Keterangan wajib diisi jika absen terlambat.",
          "Anda terlambat, mohon isi keterangan sebelum mengirim absensi.",
          "error",
        );
        return;
      }

      const processedFile = new File([finalBlob], "absensi.jpg", {
        type: "image/jpeg",
      });

      // const now = new Date();
      // const tanggalFormatted = now.toISOString().split("T")[0];
      // const jamFormatted = now.toTimeString().split(" ")[0];
      const now = getServerNow();
      if (!now) {
        Swal.fire("Error", "Waktu server belum tersinkron", "error");
        return;
      }

      const tanggalFormatted = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Jakarta",
      }).format(now);
      // const jamFormatted = new Intl.DateTimeFormat("id-ID", {
      //   hour: "2-digit",
      //   minute: "2-digit",
      //   second: "2-digit",
      //   hour12: false,
      //   timeZone: "Asia/Jakarta",
      // }).format(now);
      const jamFormatted = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Asia/Jakarta",
      });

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
      setKeterangan("");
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
    setJadwalFetched(false);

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
        { headers: { Authorization: token } },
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
      setJadwalFetched(true);
    }
  };

  // Fetch data absensi hari ini
  const fetchAbsensiHariIni = async () => {
    let loadingTimeout;
    let loadingShown = false;
    setAbsensiFetched(false);

    try {
      loadingTimeout = setTimeout(() => {
        loadingShown = true;
        showLoading("Sedang memuat absensi hari ini");
      }, 800);

      const formattedDate = new Date().toISOString().split("T")[0];
      const response = await axios.get(
        `${API_BASE_URL}/absensi-cek/${id_karyawan}/${formattedDate}`,
        { headers: { Authorization: token } },
      );

      const responseCutiIzin = await axios.get(
        `${API_BASE_URL}/cuti-izin/karyawan/${id_karyawan}/hari-ini?tanggal=${formattedDate}`,
        { headers: { Authorization: token } },
      );
      if (responseCutiIzin.data) {
        setCutiIzin(true);
      } else {
        setCutiIzin(false);
      }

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
      setAbsensiFetched(true);
    }
  };

  useEffect(() => {
    if (token && id_karyawan) {
      fetchJadwalHariIni();
      fetchAbsensiHariIni();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, id_karyawan]);

  // Helper function
  // const isWithinAbsenRange = (jamString, beforeHours, afterHours) => {
  //   if (!jamString) return false;

  //   const [jam, menit] = jamString.split(":").map(Number);
  //   const now = new Date();
  //   const jamTarget = new Date();
  //   jamTarget.setHours(jam, menit, 0, 0);

  //   const startTime = new Date(jamTarget);
  //   startTime.setHours(startTime.getHours() - beforeHours);

  //   const endTime = new Date(jamTarget);
  //   endTime.setHours(endTime.getHours() + afterHours);

  //   return now >= startTime && now <= endTime;
  // };
  const isWithinAbsenRange = (
    jamString,
    beforeHours,
    afterHours,
    reference,
  ) => {
    if (!jamString) return false;

    const [jam, menit] = jamString.split(":").map(Number);
    const now = reference || getServerNow();
    if (!now) return false;
    const jamTarget = new Date(now);
    jamTarget.setHours(jam, menit, 0, 0);

    const startTime = new Date(jamTarget);
    startTime.setHours(startTime.getHours() - beforeHours);

    const endTime = new Date(jamTarget);
    endTime.setHours(endTime.getHours() + afterHours);

    return now >= startTime && now <= endTime;
  };

  // const checkTelat = (jamMasukString) => {
  //   if (!jamMasukString) return false;

  //   const [jam, menit] = jamMasukString.split(":").map(Number);
  //   const now = new Date();
  //   const jamMasuk = new Date();
  //   jamMasuk.setHours(jam, menit, 0, 0);
  //   return now > jamMasuk;
  // };
  const checkTelat = (jamMasukString, reference) => {
    if (!jamMasukString) return false;

    const [jam, menit] = jamMasukString.split(":").map(Number);
    const now = reference || getServerNow();
    if (!now) return false;
    const jamMasuk = new Date(now);
    jamMasuk.setHours(jam, menit, 0, 0);
    return now > jamMasuk;
  };

  useEffect(() => {
    if (!jadwalFetched || !absensiFetched || !serverTime) return;

    if (
      dataJadwal &&
      dataJadwal.jam_masuk &&
      !dataAbsensiHariIni &&
      !hasShownAlert
    ) {
      const cekBoleh = isWithinAbsenRange(
        dataJadwal.jam_masuk,
        1,
        4,
        serverTime,
      );
      const telat = checkTelat(dataJadwal.jam_masuk, serverTime);
      setBolehAbsen(cekBoleh);
      setIsTelat(telat);

      if (cutiIzin) {
        Swal.fire({
          title: "Tidak Bisa Absen",
          text: `Anda sedang dalam masa cuti/izin, sehingga tidak dapat melakukan absensi.`,
          icon: "warning",
          timer: 3000,
          showConfirmButton: false,
        });
        setHasShownAlert(true);
      } else if (!cekBoleh) {
        Swal.fire({
          title: "Tidak Bisa Absen",
          text: `Absen hanya boleh dari ${subtractHours(
            dataJadwal.jam_masuk,
            1,
          )} - ${addHours(dataJadwal.jam_masuk, 4)}`,
          icon: "warning",
          timer: 3000,
          showConfirmButton: false,
        });
        setHasShownAlert(true);
      } else if (telat) {
        Swal.fire({
          title: "Anda Terlambat",
          html: `
                <p>Jam masuk shift: <strong>${dataJadwal.jam_masuk}</strong></p>
                <p class="text-danger">Mohon isi keterangan pada form sebelum mengirim absensi.</p>
              `,
          icon: "warning",
          confirmButtonText: "Mengerti",
          confirmButtonColor: "#ff9800",
        });
        setHasShownAlert(true);
      }
    }

    if (dataAbsensiHariIni) {
      setHasShownAlert(false);
      setBolehAbsen(false);
      setAbsensiFetched(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    dataJadwal,
    dataAbsensiHariIni,
    jadwalFetched,
    absensiFetched,
    cutiIzin,
    serverTime,
  ]);

  // Helper tambah jam
  const addHours = (jamString, hours) => {
    const [jam, menit] = jamString.split(":").map(Number);
    const date = new Date();
    date.setHours(jam + hours, menit, 0, 0);
    return date.toTimeString().slice(0, 5); // format "HH:MM"
  };

  const subtractHours = (jamString, hours) => {
    const [jam, menit] = jamString.split(":").map(Number);
    const date = new Date();
    date.setHours(jam - hours, menit, 0, 0);
    return date.toTimeString().slice(0, 5);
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
                  Waktu absensi: {subtractHours(dataJadwal.jam_masuk, 1)} -{" "}
                  {addHours(dataJadwal.jam_masuk, 4)}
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
            <div className="mt-2">
              <small className="text-muted">
                Waktu server (WIB):{" "}
                <strong>
                  {serverTime
                    ? serverTime.toLocaleString("id-ID", {
                        timeZone: "Asia/Jakarta",
                      })
                    : "Sinkronisasi waktu..."}
                </strong>
              </small>
            </div>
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
                  style={{ maxWidth: "1000px" }}
                />
              )}
            </div>

            {/* Keterangan hanya muncul jika telat */}
            {isTelat && (
              <div className="col-12 mt-3 mb-3">
                <div className="alert alert-warning" role="alert">
                  <i className="bx bx-time fs-4 me-2"></i>
                  <strong>Anda terlambat!</strong> Mohon isi keterangan
                  keterlambatan.
                </div>
                <div className="mb-2">
                  <label className="form-label text-danger">
                    Keterangan Keterlambatan (wajib diisi){" "}
                    <span className="text-danger">*</span>
                  </label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={keterangan}
                    onChange={(e) => setKeterangan(e.target.value)}
                    placeholder="Tuliskan alasan keterlambatan Anda..."
                  ></textarea>
                </div>
              </div>
            )}

            <div className="text-center mt-3">
              {!image ? (
                <button
                  className="btn btn-primary w-100 mt-3"
                  onClick={capture}
                  disabled={!bolehAbsen || !canAbsen || cutiIzin || !serverTime}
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
                  ) : cutiIzin ? (
                    <>
                      <i className="bx bx-time me-2"></i>
                      Sedang Cuti/Izin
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
                    disabled={isTelat && !keterangan.trim()}
                  >
                    <i className="bx bx-send me-2"></i>
                    Kirim Absensi Masuk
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

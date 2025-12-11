import axios from "axios";
// import { useEffect, useState, useCallback } from "react";
import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Swal from "sweetalert2";
import Select from "react-select";
import jsPDF from "jspdf";

const DetailPage = ({ detailData, handleBackClick }) => {
  // const { id_gaji, bulan, tahun } = detailData;
  const { id_gaji } = detailData;
  console.log("id gaji:", id_gaji);
  
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const [data, setData] = useState([]);
  const [dataAbsensi, setDataAbsensi] = useState(null);

  const getNamaBulan = (bulan) => {
    const namaBulan = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];
    return namaBulan[bulan - 1] || "";
  };

  const statusGajiOptions = [
    { value: "DITOLAK", label: "DITOLAK" },
    { value: "MENUNGGU APPROVAL", label: "MENUNGGU APPROVAL" },
    { value: "DISETUJUI", label: "DISETUJUI" },
  ];

  const [selectedStatusGaji, setSelectedStatusGaji] = useState(null);

  const fetchDetailGaji = async (id_gaji) => {
    if (!id_gaji) return;

    try {
      Swal.fire({
        title: "Mohon tunggu...",
        text: "Sedang memproses data",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      const response = await axios.get(`${API_BASE_URL}/gaji/${id_gaji}`, {
        headers: { Authorization: token },
      });

      console.log(response.data);

      Swal.close();

      if (response.status === 200) {
        setData(response.data);
        console.log("Detail Gaji Karyawan: ", response.data);
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: response.data.message || "Gagal mengambil data gaji",
        });
      }
    } catch (error) {
      Swal.close();
      console.error("Error fetching detail gaji:", error);
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const fetchAbsensiKaryawan = async (id_karyawan, bulan, tahun) => {
    if (!id_karyawan || !bulan || !tahun) return;
    try {
      // Ubah endpoint sesuai dengan API yang tersedia
      // Coba gunakan endpoint yang sama dengan templatePage.jsx
      const response = await axios.get(
        `${API_BASE_URL}/absensi-periode-riwayat/${bulan}/${tahun}`,
        { headers: { Authorization: token } }
      );

      // Filter data absensi berdasarkan id_karyawan dari response
      const absensiKaryawan = response.data.data.find(
        (item) => item.id_karyawan === id_karyawan
      );

      if (absensiKaryawan && absensiKaryawan.histori_absensi) {
        // Hitung rekapan sesuai
        const countStatus = {
          "TEPAT WAKTU": 0,
          TELAT: 0,
          ALFA: 0,
          LIBUR: 0,
          CUTI: 0,
          IZIN: 0,
        };

        let totalJamTelat = 0;
        let totalJamLembur = 0;

        absensiKaryawan.histori_absensi.forEach((absensi) => {
          if (countStatus[absensi.status_masuk] !== undefined) {
            countStatus[absensi.status_masuk]++;
          }

          // Hitung Jam Telat
          if (
            absensi.status_masuk === "TELAT" &&
            absensi.absensi_jam_masuk &&
            absensi.jadwal_jam_masuk
          ) {
            let absensiMasuk = parseInt(
              absensi.absensi_jam_masuk.split(":")[0],
              10
            );
            let jadwalMasuk = parseInt(
              absensi.jadwal_jam_masuk.split(":")[0],
              10
            );

            if (jadwalMasuk === 0) jadwalMasuk = 24;

            const selisihJam = absensiMasuk - jadwalMasuk;
            if (selisihJam > 0) {
              totalJamTelat += selisihJam;
            }
          }

          // Hitung Jam Lembur
          if (
            absensi.status_pulang === "LEMBUR" &&
            absensi.absensi_jam_pulang &&
            absensi.jadwal_jam_pulang
          ) {
            let absensiPulang = parseInt(
              absensi.absensi_jam_pulang.split(":")[0],
              10
            );
            let jadwalPulang = parseInt(
              absensi.jadwal_jam_pulang.split(":")[0],
              10
            );
            let jadwalMasuk = parseInt(
              absensi.jadwal_jam_masuk.split(":")[0],
              10
            );

            if (jadwalPulang < jadwalMasuk) jadwalPulang += 24;
            if (absensiPulang < jadwalMasuk) absensiPulang += 24;

            const selisihJam = absensiPulang - jadwalPulang;
            if (selisihJam > 0) {
              totalJamLembur += selisihJam;
            }
          }
        });

        setDataAbsensi({
          tepat_waktu: countStatus["TEPAT WAKTU"],
          telat: countStatus["TELAT"],
          alfa: countStatus["ALFA"],
          libur: countStatus["LIBUR"],
          cuti: countStatus["CUTI"],
          izin: countStatus["IZIN"],
          total_jam_telat: totalJamTelat,
          total_jam_lembur: totalJamLembur,
        });

        console.log("Data Absensi:", {
          tepat_waktu: countStatus["TEPAT WAKTU"],
          telat: countStatus["TELAT"],
          alfa: countStatus["ALFA"],
          libur: countStatus["LIBUR"],
          cuti: countStatus["CUTI"],
          izin: countStatus["IZIN"],
          total_jam_telat: totalJamTelat,
          total_jam_lembur: totalJamLembur,
        });
      } else {
        console.warn("Data absensi karyawan tidak ditemukan");
        setDataAbsensi(null);
      }

      Swal.close();
    } catch (error) {
      Swal.close();
      console.error("Error fetching absensi karyawan:", error);
      console.error(
        "Endpoint yang dicoba:",
        `${API_BASE_URL}/absensi-periode-riwayat/${bulan}/${tahun}`
      );

      // Set default data absensi agar tidak stuck di loading
      setDataAbsensi({
        tepat_waktu: 0,
        telat: 0,
        alfa: 0,
        libur: 0,
        cuti: 0,
        izin: 0,
        total_jam_telat: 0,
        total_jam_lembur: 0,
      });
    }
  };

  useEffect(() => {
    if (token && id_gaji) {
      fetchDetailGaji(id_gaji);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, id_gaji]);

  useEffect(() => {
    if (data.id_karyawan && data.bulan_gaji && data.tahun_gaji) {
      fetchAbsensiKaryawan(data.id_karyawan, data.bulan_gaji, data.tahun_gaji);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.id_karyawan, data.bulan_gaji, data.tahun_gaji]);

  const handleDownloadSlip = async () => {
    let loadingTimeout;
    let loadingShown = false;
    try {
      loadingTimeout = setTimeout(() => {
        loadingShown = true;
        Swal.fire({
          title: "Mohon tunggu...",
          text: "Sedang memproses data",
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });
      }, 1000);

      // eslint-disable-next-line no-unused-vars
      const formatDate = (dateStr) => {
        const tanggal = new Date(dateStr);
        return tanggal.toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        });
      };
      //Deklarasi Varibel
      const doc = new jsPDF("portrait", "mm", "a5");
      const pageWidth = doc.internal.pageSize.getWidth();
      // eslint-disable-next-line no-unused-vars
      let i = 0;
      if (data) {
        doc.addImage(
          "/assets/img/logos/delapanlogo.png",
          "PNG",
          5,
          5,
          55,
          20,
          null,
          "FAST"
        );
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text("PT. Delapan Delapan Logisticts", 65, 13);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.text("Jl. Raya Pamas Kuningan Jawa Barat, 45591", 65, 18);
        doc.text("Kec.Ciawi Gebang, Desa Ciputat", 65, 23);
        doc.setDrawColor(0);
        doc.setLineWidth(0.5);
        doc.line(10, 30, pageWidth - 10, 30);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        const title = `Slip Gaji Periode ${getNamaBulan(data.bulan_gaji)} ${
          data.tahun_gaji
        }`;
        const textWidth = doc.getTextWidth(title); // hitung lebar teks
        const xPos = (pageWidth - textWidth) / 2; // posisi x agar teks di tengah
        doc.text(title, xPos, 40);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.text("NIP", 10, 50);
        doc.text(`: ${data.nip}`, 35, 50);
        doc.text("Nama Karyawan", 10, 55);
        doc.text(`: ${data.nama}`, 35, 55);
        doc.text("Kantor", 10, 60);
        doc.text(`: ${data.nama_kantor}`, 35, 60);
        doc.text("Gudang", 10, 65);
        doc.text(`: ${data.nama_gudang}`, 35, 65);
        doc.text("Unit", 10, 70);
        doc.text(`: ${data.nama_unit}`, 35, 70);

        const formatTanggalIndo = (tanggal) => {
          const date = new Date(tanggal);
          const options = { day: "numeric", month: "long", year: "numeric" };
          return date.toLocaleDateString("id-ID", options);
        };
        doc.text(`Kuningan, ${formatTanggalIndo(data.tanggal_gaji)}`, 137, 50, {
          align: "right",
        });
        doc.setDrawColor(0);
        doc.setLineWidth(0.2);
        doc.line(10, 80, pageWidth - 10, 80);
        doc.line(10, 88, pageWidth - 10, 88);

        doc.setFont("helvetica", "bold");
        // Header kolom
        doc.text("Pendapatan", 10, 85);
        doc.text("Potongan", 75, 85);

        doc.setFont("helvetica", "normal");
        // Titik awal posisi Y
        let startY = 93;
        let startYRight = 93; // untuk kolom potongan di kanan

        // Total Pendapatan dan Potongan untuk Sub Total (jika dihitung di sini)
        let subTotalPendapatan = 0;
        let subTotalPotongan = 0;

        // === BAGIAN PENDAPATAN (Gaji Pokok, Bonus, Lembur) ===

        const pendapatanFields = [
          { label: "Gaji Pokok", field: "gaji_pokok" },
          { label: "Tunjangan Bonus", field: "gaji_bonus" },
          { label: "Tunjangan Lembur", field: "gaji_lembur" },
        ];

        pendapatanFields.forEach(({ label, field }) => {
          // Pastikan nilai diubah menjadi Number, karena data dari DB mungkin string
          const value = data[field] ? Number(data[field]) : 0;

          if (value > 0) {
            doc.text(label, 10, startY);
            doc.text("Rp.", 50, startY);
            doc.text(new Intl.NumberFormat("id-ID").format(value), 70, startY, {
              align: "right",
            });
            startY += 5;
            subTotalPendapatan += value;
          }
        });

        // === BAGIAN POTONGAN (Potongan Telat) ===

        const potonganFields = [
          { label: "Potongan Telat", field: "potongan_telat" },
          // Tambahkan field potongan lain di sini jika ada (misal: out_2, out_3)
        ];

        potonganFields.forEach(({ label, field }) => {
          const value = data[field] ? Number(data[field]) : 0;

          if (value > 0) {
            doc.text(label, 75, startYRight);
            doc.text("Rp.", 115, startYRight);
            doc.text(
              new Intl.NumberFormat("id-ID").format(value),
              138,
              startYRight,
              {
                align: "right",
              }
            );
            startYRight += 5;
            subTotalPotongan += value;
          }
        });

        // Pilih posisi paling bawah antara Pendapatan & Potongan
        const finalY = Math.max(startY, startYRight);

        // Garis panjang dari kiri ke kanan
        doc.line(10, finalY - 2, pageWidth - 10, finalY - 2);

        // Sub Total Pendapatan
        doc.setFont("helvetica", "normal"); // Kembali ke normal sebelum total
        doc.text("Sub Total Pendapatan", 10, finalY + 3);
        doc.text("Rp.", 50, finalY + 3);
        doc.text(
          new Intl.NumberFormat("id-ID").format(subTotalPendapatan), // Menggunakan subTotalPendapatan yang dihitung
          70,
          finalY + 3,
          { align: "right" }
        );

        doc.setFont("helvetica", "bold"); // Sub Total Potongan Bold

        // Sub Total Potongan
        doc.text("Sub Total Potongan", 75, finalY + 3);
        doc.text("Rp.", 115, finalY + 3);
        doc.text(
          new Intl.NumberFormat("id-ID").format(subTotalPotongan), // Menggunakan subTotalPotongan yang dihitung
          138,
          finalY + 3,
          { align: "right" }
        );

        // Garis panjang dari kiri ke kanan
        doc.line(10, finalY + 6, pageWidth - 10, finalY + 6);

        // Total Gaji Akhir
        doc.text("Total", 10, finalY + 11);
        doc.text("Rp.", 115, finalY + 11);
        doc.text(
          new Intl.NumberFormat("id-ID").format(data.total_gaji),
          138,
          finalY + 11,
          {
            align: "right",
          }
        );
      }
      // Simpan PDF
      doc.save(
        `Slip Gaji Periode ${getNamaBulan(data.bulan_gaji)} ${
          data.tahun_gaji
        } ${data.nama}.pdf`
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
    } catch (error) {
      console.error("Error fetching data:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat Mendownload data",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const handleUpdateStatusGaji = async () => {
    try {
      await axios.put(
        `${API_BASE_URL}/gaji/${id_gaji}/status`,
        { status_gaji: selectedStatusGaji.value },
        { headers: { Authorization: token } }
      );
      
      Swal.fire({
        title: "Berhasil",
        text: "Status gaji berhasil diperbarui",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
      
      // Refresh data dari server
      setSelectedStatusGaji(null);
      fetchDetailGaji(id_gaji);
      
    } catch (error) {
      console.error("Error updating status gaji:", error);
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat mengupdate status gaji",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="mb-3">
          <div className="divider text-start fw-bold">
            <div className="divider-text">
              <span className="menu-header-text fs-6">
                Detail Data Penggajian Karyawan
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-12 mb-3">
        <div className="">
          Klik{" "}
          <button
            className="fw-bold btn btn-link p-0"
            onClick={handleBackClick}
          >
            disini
          </button>{" "}
          untuk kembali ke menu utama Penggajian Karyawan.
        </div>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nama" className="form-label">
          Nama Karyawan
        </label>
        <input
          type="text"
          className="form-control"
          id="nama"
          placeholder="Karyawan"
          value={data.nama || ""}
          readOnly
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="periode" className="form-label">
          Periode
        </label>
        <input
          type="text"
          className="form-control"
          id="periode"
          placeholder="Bulan Tahun"
          value={
            data.bulan_gaji && data.tahun_gaji
              ? `${getNamaBulan(data.bulan_gaji)} ${data.tahun_gaji}`
              : ""
          }
          readOnly
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nama_kantor" className="form-label">
          Kantor
        </label>
        <input
          type="text"
          className="form-control"
          id="nama_kantor"
          placeholder="Kantor"
          value={data.nama_kantor || ""}
          readOnly
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nama_gudang" className="form-label">
          Gudang
        </label>
        <input
          type="text"
          className="form-control"
          id="nama_gudang"
          placeholder="gudang"
          value={data.nama_gudang || ""}
          readOnly
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nama_unit" className="form-label">
          Unit
        </label>
        <input
          type="text"
          className="form-control"
          id="nama_unit"
          placeholder="Unit"
          value={data.nama_unit || ""}
          readOnly
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="gaji_pokok" className="form-label">
          Gaji Pokok
        </label>
        <input
          type="text"
          className="form-control"
          id="gaji_pokok"
          placeholder="Unit"
          value={
            data.gaji_pokok
              ? `Rp ${new Intl.NumberFormat("id-ID").format(data.gaji_pokok)}`
              : "Rp 0"
          }
          readOnly
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="gaji_bonus" className="form-label">
          Gaji Bonus
        </label>
        <input
          type="text"
          className="form-control"
          id="gaji_bonus"
          placeholder="Unit"
          value={
            data.gaji_bonus
              ? `Rp ${new Intl.NumberFormat("id-ID").format(data.gaji_bonus)}`
              : "Rp 0"
          }
          readOnly
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="gaji_lembur" className="form-label">
          Gaji Lembur
        </label>
        <input
          type="text"
          className="form-control"
          id="gaji_lembur"
          placeholder="Unit"
          value={
            data.gaji_lembur
              ? `Rp ${new Intl.NumberFormat("id-ID").format(data.gaji_lembur)}`
              : "Rp 0"
          }
          readOnly
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="potongan_telat" className="form-label">
          Potongan Telat
        </label>
        <input
          type="text"
          className="form-control"
          id="potongan_telat"
          placeholder="Unit"
          value={
            data.potongan_telat
              ? `Rp ${new Intl.NumberFormat("id-ID").format(
                  data.potongan_telat
                )}`
              : "Rp 0"
          }
          readOnly
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="total_gaji" className="form-label">
          Total Gaji
        </label>
        <input
          type="text"
          className="form-control"
          id="total_gaji"
          placeholder="Unit"
          value={
            data.total_gaji
              ? `Rp ${new Intl.NumberFormat("id-ID").format(data.total_gaji)}`
              : "Rp 0"
          }
          readOnly
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="status_gaji" className="form-label">
          Status Gaji
        </label>
        <Select 
          id="status_gaji"
          value={
            selectedStatusGaji 
              ? selectedStatusGaji 
              : statusGajiOptions.find(
                  (option) => option.value === data.status_gaji
                )
          }
          onChange={(selectedOption) => setSelectedStatusGaji(selectedOption)}
          options={statusGajiOptions}
          placeholder="Pilih Status Gaji"
          isDisabled={data.status_gaji === "DISETUJUI" || data.status_gaji === "DITOLAK"}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="proses" className="form-label">
          Proses
        </label>
        {data.status_gaji === "DISETUJUI" ? (
          <button className="btn btn-primary w-100" onClick={handleDownloadSlip}>
            DOWNLOAD SLIP GAJI
          </button>
        ) : data.status_gaji === "MENUNGGU APPROVAL" ? (
          <button 
            className="btn btn-secondary w-100" 
            onClick={handleUpdateStatusGaji}
            disabled={!selectedStatusGaji}
          >
            UPDATE STATUS GAJI
          </button>
        ) : null}
      </div>

      {/* TABEL REKAPAN ABSENSI */}
      <div className="col-lg-12 mt-5">
        <div className="mb-3">
          <div className="divider text-start fw-bold">
            <div className="divider-text">
              <span className="menu-header-text fs-6">
                Rekapan Absensi Karyawan
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-12">
        {dataAbsensi ? (
          <div className="table-responsive">
            <table className="table table-bordered table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th className="text-center text-white bg-info">Tepat Waktu</th>
                  <th className="text-center text-white bg-warning">Telat</th>
                  <th className="text-center text-white bg-danger">Alfa</th>
                  <th className="text-center text-white bg-secondary">Libur</th>
                  <th className="text-center text-white bg-success">Cuti</th>
                  <th className="text-center text-white bg-primary">Izin</th>
                  <th className="text-center text-white bg-info">Jam Telat</th>
                  <th className="text-center text-white bg-success">
                    Jam Lembur
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-center bg-light">
                    <strong>{dataAbsensi.tepat_waktu}</strong>
                  </td>
                  <td className="text-center bg-light">{dataAbsensi.telat}</td>
                  <td className="text-center bg-light">{dataAbsensi.alfa}</td>
                  <td className="text-center bg-light">{dataAbsensi.libur}</td>
                  <td className="text-center bg-light">
                    <span className="badge bg-success">{dataAbsensi.cuti}</span>
                  </td>
                  <td className="text-center bg-light">
                    <span className="badge bg-primary">{dataAbsensi.izin}</span>
                  </td>
                  <td className="text-center bg-light">
                    <strong>{dataAbsensi.total_jam_telat} jam</strong>
                  </td>
                  <td className="text-center bg-light">
                    <strong>{dataAbsensi.total_jam_lembur} jam</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div className="alert alert-info text-center">
            Memuat data absensi...
          </div>
        )}
      </div>
    </div>
  );
};

DetailPage.propTypes = {
  detailData: PropTypes.shape({
    id_gaji: PropTypes.number.isRequired,
    id_karyawan: PropTypes.number.isRequired,
  }).isRequired,
  handleBackClick: PropTypes.func.isRequired,
};

export default DetailPage;

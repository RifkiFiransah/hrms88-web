import axios from "axios";
// eslint-disable-next-line no-unused-vars
import { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import Swal from "sweetalert2";
// eslint-disable-next-line no-unused-vars
import Select from "react-select";

const DetailPage = ({ detailData, handleBackClick }) => {
  const { id_karyawan, bulan, tahun } = detailData;
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const [data, setData] = useState([]);

  const fetchDetailJadwal = async (id_karyawan, bulan, tahun) => {
    if (!id_karyawan || !bulan || !tahun) return; // pastikan param lengkap

    try {
      Swal.fire({
        title: "Mohon tunggu...",
        text: "Sedang memproses data",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      const response = await axios.post(
        `${API_BASE_URL}/jadwal-shift/detail`,
        { id_karyawan, bulan, tahun },
        { headers: { Authorization: token } }
      );

      Swal.close();

      if (response.data.status === "success") {
        setData(response.data.data);
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: response.data.message || "Gagal mengambil data jadwal",
        });
      }
    } catch (error) {
      Swal.close();
      console.error("Error fetching detail jadwal:", error);
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  useEffect(() => {
    // Panggil saat token dan detailData berubah & pastikan param ada
    if (token && id_karyawan && bulan && tahun) {
      fetchDetailJadwal(id_karyawan, bulan, tahun);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, id_karyawan, bulan, tahun]);

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="mb-3">
          <div className="divider text-start fw-bold">
            <div className="divider-text">
              <span className="menu-header-text fs-6">
                Detail Data Jadwal Bulanan Karyawan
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
          untuk kembali ke menu utama Jadwal.
        </div>
      </div>
      <div className="col-lg-12">
        <div className="table-responsive text-nowrap">
          <table className="table">
            <thead>
              <tr
                style={{ cursor: "pointer" }}
                // onClick={() => handlePageChange()}
              >
                <th style={{ width: "5px" }}>No</th>
                <th style={{ width: "10px" }}>Tanggal</th>
                <th>Nama Karyawan</th>
                <th>Gudang</th>
                <th>Unit</th>
                <th>Kode Shift</th>
                <th>Jam</th>
              </tr>
            </thead>
            <tbody className="table-border-bottom-0">
              {data.map((item, index) => (
                <tr
                  key={item.id_jadwal_shift ?? index}
                  // style={{ cursor: "pointer" }}
                  // onClick={() => handlePageChange(item)}
                >
                  <td>{index + 1}</td>
                  <td>
                    {item.tanggal}/{item.bulan}/{item.tahun}
                  </td>
                  <td>{item.nama}</td>
                  <td>{item.nama_gudang}</td>
                  <td>{item.nama_unit}</td>
                  <td>{item.nama_shift}</td>
                  <td>
                    {item.jam_masuk} - {item.jam_pulang}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

DetailPage.propTypes = {
  detailData: PropTypes.shape({
    id_karyawan: PropTypes.number.isRequired,
    bulan: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    tahun: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  }).isRequired,
  handleBackClick: PropTypes.func.isRequired,
};

export default DetailPage;

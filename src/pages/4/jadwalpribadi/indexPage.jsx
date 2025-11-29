import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan = localStorage.getItem("id_karyawan");
  const [data, setData] = useState([]);

  const fetchDetailJadwal = async (id_karyawan) => {
    const now = new Date();
    const bulan = String(now.getMonth() + 1).padStart(2, "0");
    const tahun = now.getFullYear();
    if (!id_karyawan || !bulan || !tahun) return;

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
          title: "Informasi",
          text: "Jadwal anda untuk bulan ini belum diupload",
          icon: "info",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      Swal.close();
      console.error("Error fetching detail jadwal:", error);
      Swal.fire({
        title: "Informasi",
        text: "Jadwal anda untuk bulan ini belum diupload",
        icon: "info",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const handlePageChange = (item) => {
    // Logic untuk navigasi ke halaman detail atau edit
    console.log("Navigasi ke halaman detail/edit untuk item:", item);
  };

  useEffect(() => {
    if (token) {
      fetchDetailJadwal(id_karyawan);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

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
      <div className="col-lg-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">Data Diri</span>
          </div>
        </div>
      </div>
      <div className="col-lg-12">
        <div className="table-responsive text-nowrap">
          <table className="table">
            <thead>
              <tr
                style={{ cursor: "pointer" }}
                onClick={() => handlePageChange()}
              >
                <th style={{ width: "5px" }}>No</th>
                <th style={{ width: "10px" }}>Tanggal</th>
                <th>Karyawan</th>
                <th>Shift & Jam</th>
              </tr>
            </thead>
            <tbody className="table-border-bottom-0">
              {data.map((item, index) => (
                <tr
                  key={item.id_jadwal_shift ?? index}
                  style={{ cursor: "pointer" }}
                  onClick={() => handlePageChange(item)}
                >
                  <td>{index + 1}</td>
                  <td>
                    {item.tanggal}/{item.bulan}/{item.tahun}
                  </td>
                  <td>{item.nama}</td>
                  <td>
                    {item.nama_shift} ({item.jam_masuk} - {item.jam_pulang})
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

export default IndexPage;

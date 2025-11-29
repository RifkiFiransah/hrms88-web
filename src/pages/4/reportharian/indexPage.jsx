import { useState, useEffect } from "react";
import AddPage from "./addPage";
import DetailPage from "./detailPage";
import axios from "axios";
import Swal from "sweetalert2";

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan = localStorage.getItem("id_karyawan");

  const [data, setData] = useState([]);
  const [detailId, setDetailId] = useState(null);
  const [currentView, setCurrentView] = useState("index");
  const [showFilters, setShowFilters] = useState(false);
  const [cekKinerjaHariIni, setCekKinerjaHariIni] = useState([]);

  const [filters, setFilters] = useState({
    start_date: "",
    end_date: "",
  });

  const [tempFilters, setTempFilters] = useState({
    start_date: "",
    end_date: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setTempFilters((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleApplyFilter = () => {
    setFilters(tempFilters);
  };

  const handleAddClick = () => setCurrentView("add");

  const handlePageChange = (item) => {
    setDetailId(item.id_rekap);
    setCurrentView("detail");
  };

  const handleBackClick = () => {
    setCurrentView("index");
    fetchKinerja();
  };

  const fetchCekKinerjaHariIni = async () => {
    const tanggal = new Date().toISOString().split("T")[0];
    try {
      const response = await axios.get(
        `${API_BASE_URL}/kinerja/hari-ini/${id_karyawan}/${tanggal}`,
        {
          headers: {
            Authorization: token,
          },
        }
      );
      setCekKinerjaHariIni(response.data);
      console.log("Cek Kinerja: ", response.data);
      
    } catch (error) {
      console.error("Error fetching cek kinerja hari ini:", error);
    }
  };

  const fetchKinerja = async () => {
    if (!token || !id_karyawan) return;

    const params = {};
    if (filters.start_date) params.start_date = filters.start_date;
    if (filters.end_date) params.end_date = filters.end_date;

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

      const response = await axios.get(
        `${API_BASE_URL}/kinerja/karyawan/${id_karyawan}`,
        {
          params,
          headers: {
            Authorization: token,
          },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      setData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat mengambil data",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  useEffect(() => {
    if (token && id_karyawan) {
      fetchKinerja();
      fetchCekKinerjaHariIni();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, id_karyawan, filters]);

  return (
    <div>
      {currentView === "index" && (
        <>
          <div className="row">
            <div className="col-lg-12 mb-3">
              <div className="divider text-start fw-bold">
                <div className="divider-text">
                  <span className="menu-header-text fs-6">
                    Data Laporan Harian
                  </span>
                </div>
              </div>
            </div>

            <div className="col-lg-12 mb-3">
              {cekKinerjaHariIni ? (
                <div>
                  Klik{" "}
                  <button
                    className="fw-bold btn btn-link p-0"
                    key={cekKinerjaHariIni.id_rekap}
                        onClick={() => handlePageChange(cekKinerjaHariIni)}
                        style={{ cursor: "pointer" }}
                  >
                    disini
                  </button>{" "}
                  anda sudah mengisi data Laporan Harian.
                </div>
              ) : (
                <div>
                  Klik{" "}
                  <button
                    className="fw-bold btn btn-link p-0"
                    onClick={handleAddClick}
                  >
                    disini
                  </button>{" "}
                  untuk menambahkan data Laporan Harian.
                </div>
              )}
            </div>

            <div className="col-md-3 col-sm-12 mb-3">
              <label htmlFor="" className="form-label">
                FILTER
              </label>
              <button
                className="btn btn-primary w-100"
                onClick={() => setShowFilters((prev) => !prev)}
              >
                {showFilters ? "SEMBUNYIKAN FILTER" : "TAMPILKAN FILTER"}
              </button>
            </div>

            {showFilters && (
              <div className="col-lg-12 mb-3">
                <div className="row">
                  <div className="col-md-3 col-sm-12 mb-3">
                    <label htmlFor="start_date" className="form-label">
                      Mulai Tanggal
                    </label>
                    <input
                      type="date"
                      className="form-control text-uppercase"
                      id="start_date"
                      value={tempFilters.start_date}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-3 col-sm-12 mb-3">
                    <label htmlFor="end_date" className="form-label">
                      Sampai Tanggal
                    </label>
                    <input
                      type="date"
                      className="form-control text-uppercase"
                      id="end_date"
                      value={tempFilters.end_date}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-3 col-sm-12 mb-3">
                    <label htmlFor="" className="form-label">
                      Proses
                    </label>
                    <button
                      className="btn btn-primary w-100"
                      onClick={handleApplyFilter}
                    >
                      TAMPILKAN DATA
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="col-lg-12">
              <div className="table-responsive text-nowrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th style={{ width: "5px" }}>No</th>
                      <th style={{ width: "50px" }}>Tanggal</th>
                      <th>Laporan Harian</th>
                    </tr>
                  </thead>
                  <tbody className="table-border-bottom-0">
                    {data.map((item, index) => (
                      <tr
                        key={item.id_rekap}
                        onClick={() => handlePageChange(item)}
                        style={{ cursor: "pointer" }}
                      >
                        <td>{index + 1}</td>
                        <td>
                          {new Date(item.tanggal).toLocaleDateString("id-ID")}
                        </td>
                        <td className="text-primary">
                          Klik di sini untuk lihat detail
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {currentView === "detail" && (
        <DetailPage
          detailId={detailId}
          handlePageChange={handlePageChange}
          handleBackClick={handleBackClick}
        />
      )}

      {currentView === "add" && (
        <AddPage
          handlePageChange={handlePageChange}
          handleBackClick={handleBackClick}
        />
      )}
    </div>
  );
};

export default IndexPage;

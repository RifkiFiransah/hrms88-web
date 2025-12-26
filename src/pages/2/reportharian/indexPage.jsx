import { useState, useEffect } from "react";
import AddPage from "./addPage";
import DetailPage from "./detailPage";
import axios from "axios";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan = localStorage.getItem("id_karyawan");

  const [data, setData] = useState([]);
  const [detailId, setDetailId] = useState(null);
  const [currentView, setCurrentView] = useState("index");
  const [showFilters, setShowFilters] = useState(false);
  const [cekKinerjaHariIni, setCekKinerjaHariIni] = useState(null);

  const [filters, setFilters] = useState({
    start_date: "",
    end_date: "",
    filter_type: "range",
  });

  const [tempFilters, setTempFilters] = useState({
    start_date: "",
    end_date: "",
    filter_type: "range",
    selectedMonth: new Date().toISOString().split("T")[0].slice(0, 7),
    selectWeek: Math.ceil(new Date().getDate() / 7),
  });

  // Help fungsi untuk mendapatkan range mingguan dalam sebuah bulan
  const getWeekRange = (year, month, week) => {
    const firstDayOfMonth = new Date(year, parseInt(month.split("-")[1]) - 1, 1);
    const firstDayOfWeek = firstDayOfMonth.getDate() + (week - 1) * 7 - firstDayOfMonth.getDay();
    const startDate = new Date(year, parseInt(month.split("-")[1]) - 1, firstDayOfWeek);
    const endDate = new Date(year, parseInt(month.split("-")[1]) - 1, firstDayOfWeek + 6);
    return {
      start: startDate.toISOString().split("T")[0],
      end: endDate.toISOString().split("T")[0],
    };
  }

  // Help fungsi untuk mendapatkan range bulanan
  const getMonthRange = (monthStr) => {
    const [year, month] = monthStr.split("-");
    const start = new Date(year, parseInt(month) - 1, 1).toISOString().split("T")[0];
    const end = new Date(year, parseInt(month), 0).toISOString().split("T")[0];
    return {
      start,
      end,
    };
  }

  const handleChange = (e) => {
    const { id, value } = e.target;
    setTempFilters((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleApplyFilter = () => {
    let newFilters = {
      filter_type: tempFilters.filter_type,
      start_date: "",
      end_date: "",
    };

    if (tempFilters.filter_type === "range") {
      newFilters.start_date = tempFilters.start_date;
      newFilters.end_date = tempFilters.end_date;
    } else if (tempFilters.filter_type === "bulan") {
      const monthRange = getMonthRange(tempFilters.selectedMonth);
      newFilters.start_date = monthRange.start;
      newFilters.end_date = monthRange.end;
    } else if (tempFilters.filter_type === "mingguan") {
      const [year, month] = tempFilters.selectedMonth.split("-");
      const weekRange = getWeekRange(year, month, tempFilters.selectedWeek);
      newFilters.start_date = weekRange.start;
      newFilters.end_date = weekRange.end;
    }

    setFilters(newFilters);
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

      // Sort data berdasarkan terbaru
      const sortedData = response.data.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
      setData(sortedData);
      //

      // setData(response.data);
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

  // Kolom Datable
  const columns = [
    {
      name: "No",
      selector: (row, index) => index + 1,
      width: "70px",
      center: true,
    },
    {
      name: "Tanggal",
      selector: (row) => new Date(row.tanggal).toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" }),
      width: "300px",
      sortable: true,
    },
    {
      name: "Laporan Harian",
      selector: (row) => row.laporan_harian,
      // eslint-disable-next-line react/display-name
      cell: () => (
        <span className="text-primary">Klik di sini untuk lihat detail</span>
      ),
      grow: 2,
    },
  ];

  // Custom styles untuk DataTable
  const customStyles = {
    headRow: {
      style: {
        backgroundColor: "#696cff",
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: "14px",
        borderRadius: "8px 8px 0 0",
      },
    },
    rows: {
      style: {
        fontSize: "13px",
        "&:hover": {
          backgroundColor: "#f5f5f9",
          cursor: "pointer",
        },
      },
      stripedStyle: {
        backgroundColor: "#fafafa",
      },
    },
  };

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
                  {/* Klik{" "}
                  <button
                    className="fw-bold btn btn-link p-0"
                    key={cekKinerjaHariIni.id_rekap}
                    onClick={() => handlePageChange(cekKinerjaHariIni)}
                    style={{ cursor: "pointer" }}
                  >
                    disini
                  </button>{" "} */}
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
                    <label htmlFor="filter_type" className="form-label">
                      Tipe Filter
                    </label>
                    <select
                      className="form-select"
                      id="filter_type"
                      value={tempFilters.filter_type}
                      onChange={handleChange}
                    >
                      <option value="range">Rentang Tanggal</option>
                      <option value="bulan">Bulanan</option>
                      <option value="mingguan">Mingguan</option>
                    </select>
                  </div>

                  {tempFilters.filter_type === "range" && (
                    <>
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
                    </>
                  )}

                  {tempFilters.filter_type === "bulan" && (
                    <div className="col-md-3 col-sm-12 mb-3">
                      <label htmlFor="selectedMonth" className="form-label">
                        Pilih Bulan
                      </label>
                      <input
                        type="month"
                        className="form-control"
                        id="selectedMonth"
                        value={tempFilters.selectedMonth}
                        onChange={handleChange}
                      />
                    </div>
                  )}

                  {tempFilters.filter_type === "mingguan" && (
                    <>
                      <div className="col-md-3 col-sm-12 mb-3">
                        <label htmlFor="selectedMonth" className="form-label">
                          Pilih Bulan
                        </label>
                        <input
                          type="month"
                          className="form-control"
                          id="selectedMonth"
                          value={tempFilters.selectedMonth}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-md-3 col-sm-12 mb-3">
                        <label htmlFor="selectedWeek" className="form-label">
                          Pilih Minggu
                        </label>
                        <select
                          className="form-select"
                          id="selectedWeek"
                          value={tempFilters.selectedWeek}
                          onChange={handleChange}
                        >
                          <option value="1">Minggu 1</option>
                          <option value="2">Minggu 2</option>
                          <option value="3">Minggu 3</option>
                          <option value="4">Minggu 4</option>
                          <option value="5">Minggu 5</option>
                        </select>
                      </div>
                    </>
                  )}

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
              <DataTable
                columns={columns}
                data={data}
                customStyles={customStyles}
                pagination
                highlightOnHover
                pointerOnHover
                onRowClicked={handlePageChange}
                striped
                noHeader
                responsive
                noDataComponent={
                  <div className="text-center py-5">
                    <i className="bx bx-calendar-x fs-1 text-muted"></i>
                    <p className="mt-3 text-muted">
                      Tidak ada jadwal untuk periode yang dipilih
                    </p>
                  </div>
                }
              />
              {/* <div className="table-responsive text-nowrap">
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
              </div> */}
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

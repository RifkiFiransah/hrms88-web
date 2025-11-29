import { useState, useEffect } from "react";
import AddPage from "./addPage";
import DetailPage from "./detailPage";
import axios from "axios";
import Select from "react-select";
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

  const handlePageChange = (item) => {
    setDetailId(item.id_pengumuman);
    setCurrentView("detail");
  };

  const handleBackClick = () => {
    setCurrentView("index");
    fetchPengumuman();
  };

  const fetchPengumuman = async () => {
    if (!token) return;

    const payload = {
      start_date: filters.start_date || null,
      end_date: filters.end_date || null,
    };

    console.log("Fetching with payload:", payload);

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

      const response = await axios.post(
        `${API_BASE_URL}/pengumuman/filters`,
        payload,
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      setData(response.data);

      console.log("Data pengumuman:", response.data);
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
      fetchPengumuman();
    }
  }, [token, id_karyawan, filters]);

  const handleAddClick = () => setCurrentView("add");

  // DataTable Columns
  const columns = [
    {
      name: "No",
      selector: (row, index) => index + 1,
      width: "70px",
      center: true,
    },
    {
      name: "Tanggal",
      selector: (row) => new Date(row.tanggal).toLocaleDateString("id-ID"),
      sortable: true,
      width: "120px",
    },
    {
      name: "Kegiatan",
      selector: (row) => row.kegiatan,
      sortable: true,
      grow: 1,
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

  const paginationComponentOptions = {
    rowsPerPageText: "Baris per halaman",
    rangeSeparatorText: "dari",
    selectAllRowsItem: true,
    selectAllRowsItemText: "Semua",
  };

  return (
    <div>
      {currentView === "index" && (
        <>
          <div className="row">
            <div className="col-lg-12">
              <div className="divider text-start fw-bold">
                <div className="divider-text">
                  <span className="menu-header-text fs-6">Data Pengumuman</span>
                </div>
              </div>
            </div>
            <div className="col-lg-12 mb-3">
              <div className="">
                Klik{" "}
                <button
                  className="fw-bold btn btn-link p-0"
                  onClick={() => handleAddClick()}
                >
                  disini
                </button>{" "}
                untuk membuat Pengumuman.
              </div>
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
              <div className="card">
                <div className="card-body">
                  <DataTable
                    columns={columns}
                    data={data}
                    pagination
                    paginationComponentOptions={paginationComponentOptions}
                    customStyles={customStyles}
                    highlightOnHover
                    pointerOnHover
                    responsive
                    striped
                    onRowClicked={handlePageChange}
                    noDataComponent={
                      <div className="text-center py-5">
                        <i className="bx bx-mail-send fs-1 text-muted"></i>
                        <p className="mt-3 text-muted">
                          Tidak ada data pengumuman
                        </p>
                      </div>
                    }
                  />
                </div>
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

      {currentView === "add" && <AddPage handleBackClick={handleBackClick} />}
    </div>
  );
};

export default IndexPage;

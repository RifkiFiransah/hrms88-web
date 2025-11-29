import { useState, useEffect } from "react";
import AddPage from "./addPage";
import DetailPage from "./detailPage";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";

const optionStatusReimbusment = [
  { value: "MENUNGGU APPROVAL", label: "MENUNGGU APPROVAL" },
  { value: "DISETUJUI", label: "DISETUJUI" },
  { value: "DITOLAK", label: "DITOLAK" },
];

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan_local = localStorage.getItem("id_karyawan");
  const id_karyawan = [id_karyawan_local];
  const [data, setData] = useState([]);
  const [detailId, setDetailId] = useState(null);
  const [currentView, setCurrentView] = useState("index");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedOptionStatusReimbusment, setSelectedOptionStatusReimbusment] =
    useState(null);
  const [filters, setFilters] = useState({
    tanggal: [],
    status_reimbusment: [],
    id_karyawan: [],
  });
  const [tempFilters, setTempFilters] = useState({
    ...filters,
  });

  const fetchReimbusment = async (filters = {}) => {
    let loadingTimeout;
    let loadingShown = false;

    const { tanggal = [], status_reimbusment = [], id_karyawan } = filters;

    // Pastikan id_karyawan selalu ada
    const payload = {
      tanggal,
      status_reimbusment,
      id_karyawan: id_karyawan?.length ? id_karyawan : [id_karyawan_local],
    };

    console.log("Fetching with payload:", payload);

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
        `${API_BASE_URL}/reimbusment/filters`,
        payload,
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setData(response.data);
    } catch (error) {
      console.error("Error fetching Reimbusment:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data Reimbusment",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  useEffect(() => {
    fetchReimbusment({
      tanggal: [],
      status_reimbusment: [],
      id_karyawan: [],
    });
  }, [token]);

  useEffect(() => {
    const payload = {
      tanggal: filters.tanggal || [],
      status_reimbusment: filters.status_reimbusment || [],
      id_karyawan: filters.id_karyawan || [],
    };
    fetchReimbusment(payload);
    console.log("Filters applied:", payload);
  }, [filters]);

  const handleAddClick = () => setCurrentView("add");

  const handlePageChange = (item) => {
    setDetailId(item.id_reimbusment);
    setCurrentView("detail");
  };

  const handleBackClick = () => {
    setCurrentView("index");
    fetchReimbusment({
      tanggal: [],
      status_reimbusment: [],
      id_karyawan: [],
    });
  };

  const handleApplyFilter = () => {
    setFilters(tempFilters);
  };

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
      width: "200px",
    },
    {
      name: "Nominal",
      selector: (row) => `Rp ${Number(row.nominal || 0).toLocaleString("id-ID")}`,
      sortable: true,
      width: "150px",
    },
    {
      name: "Status",
      selector: (row) => row.status_reimbusment,
      sortable: true,
      width: "150px",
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
              <div className="mb-3">
                <div className="divider text-start fw-bold">
                  <div className="divider-text">
                    <span className="menu-header-text fs-6">Reimbusment</span>
                  </div>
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
                untuk mengajukan Reimbusment.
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
              <>
                <div className="col-lg-12 mb-3">
                  <div className="row">
                    <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
                      <label htmlFor="tanggal" className="form-label">
                        Tanggal
                      </label>
                      <input
                        type="date"
                        className="form-control text-uppercase"
                        id="tanggal"
                        value={tempFilters.tanggal || ""}
                        onChange={(e) =>
                          setTempFilters({
                            ...tempFilters,
                            tanggal: e.target.value ? [e.target.value] : [],
                          })
                        }
                      />
                    </div>
                    <div className="col-md-3 mb-3">
                      <label
                        htmlFor="status_reimbusment"
                        className="form-label"
                      >
                        Status
                      </label>
                      <Select
                        options={optionStatusReimbusment}
                        value={optionStatusReimbusment.filter((opt) =>
                          tempFilters.status_reimbusment?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            status_reimbusment: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Status Reimbusment"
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
              </>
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
                        <i className="bx bx-wallet fs-1 text-muted"></i>
                        <p className="mt-3 text-muted">
                          Tidak ada data reimbusment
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

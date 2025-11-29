import { useState, useEffect } from "react";
import AddPage from "./addPage";
import DetailPage from "./detailPage";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";

const optionJenisCutiIzin = [
  { value: "CUTI", label: "CUTI" },
  { value: "IZIN", label: "IZIN" },
];

const optionStatusCutiIzin = [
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
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionJenisCutiIzin, setSelectedOptionJenisCutiIzin] =
    useState(null);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionStatusCutiIzin, setSelectedOptionStatusCutiIzin] =
    useState(null);
  const [filters, setFilters] = useState({
    jenis: [],
    status: [],
    id_karyawan: id_karyawan,
  });
  const [tempFilters, setTempFilters] = useState({
    ...filters,
  });

  const fetchCutiIzin = async ({
    jenis = [],
    status = [],
    id_karyawan = [],
  } = {}) => {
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

      const payload = {
        jenis,
        status,
        id_karyawan,
      };

      const response = await axios.post(
        `${API_BASE_URL}/cuti-izin/filters`,
        payload,
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setData(response.data);
    } catch (error) {
      console.error("Error fetching cuti/izin:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data cuti/izin",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  useEffect(() => {
    fetchCutiIzin({
      jenis: [],
      status: [],
      id_karyawan: id_karyawan,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    const payload = {
      jenis: filters.jenis || [],
      status: filters.status || [],
      id_karyawan: filters.id_karyawan || [],
    };
    fetchCutiIzin(payload);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const handleAddClick = () => setCurrentView("add");

  const handlePageChange = (item) => {
    setDetailId(item.id_cuti_izin);
    setCurrentView("detail");
  };

  const handleBackClick = () => {
    setCurrentView("index");
    fetchCutiIzin({
      jenis: [],
      status: [],
      id_karyawan: id_karyawan,
    });
  };

  const handleApplyFilter = () => {
    setFilters(tempFilters);
  };

  // Fungsi untuk menentukan warna badge
  const getStatusBadge = (status) => {
    let colorClass = "bg-label-secondary"; // Default color

    // Tentukan warna berdasarkan status
    switch (status.toLowerCase()) {
      case "menunggu approval":
        colorClass = "bg-label-warning"; // Kuning untuk Menunggu
        break;
      case "disetujui":
        colorClass = "bg-label-success"; // Hijau untuk Disetujui
        break;
      case "ditolak":
        colorClass = "bg-label-danger"; // Merah untuk Ditolak
        break;
      default:
        colorClass = "bg-label-secondary";
    }

    // Menggunakan span dengan class badge Bootstrap (asumsi Anda menggunakan Bootstrap/template yang mendukung class ini)
    return (
      <span className={`badge ${colorClass} text-uppercase`}>{status}</span>
    );
  };

  const getJenisTextColor = (jenis) => {
    let colorClass = "text-secondary"; // Default color

    // Tentukan warna berdasarkan jenis
    switch (jenis.toLowerCase()) {
      case "cuti":
        colorClass = "text-primary"; // Biru untuk Cuti
        break;
      case "izin":
        colorClass = "text-success"; // Hijau untuk Izin
        break;
      default:
        colorClass = "text-secondary";
    }

    // Mengembalikan elemen <span> dengan kelas warna yang ditentukan
    return <span className={`fw-bold ${colorClass}`}>{jenis}</span>;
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
      name: "Tanggal Mulai",
      selector: (row) =>
        new Date(row.tanggal_mulai).toLocaleDateString("id-ID"),
      sortable: true,
      center: true,
    },
    {
      name: "Tanggal Selesai",
      selector: (row) =>
        new Date(row.tanggal_selesai).toLocaleDateString("id-ID"),
      sortable: true,
      center: true,
    },
    {
      name: "Jenis",
      selector: (row) => getJenisTextColor(row.jenis),
      sortable: true,
      center: true,
    },
    {
      name: "Status",
      selector: (row) => getStatusBadge(row.status),
      sortable: true,
      center: true,
    },
    {
      name: "Keterangan",
      selector: (row) => row.alasan,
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
              <div className="mb-3">
                <div className="divider text-start fw-bold">
                  <div className="divider-text">
                    <span className="menu-header-text fs-6">
                      Data Cuti/Izin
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
                  onClick={() => handleAddClick()}
                >
                  disini
                </button>{" "}
                untuk mengajukan Cuti/Izin.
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
                    <div className="col-md-3 mb-3">
                      <label htmlFor="jenis" className="form-label">
                        Jenis Cuti/Izin
                      </label>
                      <Select
                        options={optionJenisCutiIzin}
                        value={optionJenisCutiIzin.filter((opt) =>
                          tempFilters.jenis?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            jenis: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Jenis Cuti/Izin"
                      />
                    </div>
                    <div className="col-md-3 mb-3">
                      <label htmlFor="status" className="form-label">
                        Status Cuti/Izin
                      </label>
                      <Select
                        options={optionStatusCutiIzin}
                        value={optionStatusCutiIzin.filter((opt) =>
                          tempFilters.status?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            status: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Status Cuti/Izin"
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
                        <i className="bx bx-calendar-x fs-1 text-muted"></i>
                        <p className="mt-3 text-muted">
                          Tidak ada data cuti/izin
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

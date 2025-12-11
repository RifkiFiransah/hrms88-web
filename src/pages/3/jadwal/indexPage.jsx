import { useState, useEffect } from "react";
import AddPage from "./addPage";
import DetailPage from "./detailPage";
import TemplatePage from "./templatePage";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  // eslint-disable-next-line no-unused-vars
  const id_user = localStorage.getItem("id_user");
  const [data, setData] = useState([]);
  const [currentView, setCurrentView] = useState("index");
  const [optionsGudang, setOptionsGudang] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionGudang, setSelectedOptionGudang] = useState(null);
  const [optionsUnit, setOptionsUnit] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionUnit, setSelectedOptionUnit] = useState(null);
  const [optionsKaryawan, setOptionsKaryawan] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionsKaryawan, setSelectedOptionsKaryawan] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [detailData, setDetailData] = useState({
    id_karyawan: null,
    bulan: null,
    tahun: null,
  });
  const [filters, setFilters] = useState({
    id_gudang: [],
    id_unit: [],
    id_karyawan: [],
    bulan: null,
    tahun: null,
  });
  const [tempFilters, setTempFilters] = useState({
    ...filters,
  });

  const bulanNama = [
    "JANUARI",
    "FEBRUARI",
    "MARET",
    "APRIL",
    "MEI",
    "JUNI",
    "JULI",
    "AGUSTUS",
    "SEPTEMBER",
    "OKTOBER",
    "NOVEMBER",
    "DESEMBER",
  ];

  const handleAddClick = () => setCurrentView("add");

  const handleTemplateClick = () => setCurrentView("template");

  const handlePageChange = (item) => {
    setDetailData({
      id_karyawan: item.id_karyawan,
      bulan: item.bulan,
      tahun: item.tahun,
    });
    setCurrentView("detail");
  };

  const handleBackClick = () => {
    setCurrentView("index");
    fetchJadwalShift();
  };

  const fetchGudang = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/gudang`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.gudang.map((data) => ({
        value: data.id_gudang,
        label: data.nama_gudang,
      }));
      setOptionsGudang(options);
    } catch (error) {
      console.error("Error fetching data:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const fetchUnit = async () => {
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

      // const response = await axios.post(
      //   `${API_BASE_URL}/unit/by-departemen`,
      //   { id_gudang: id_gudangList }, // dikirim sebagai array di body
      //   {
      //     headers: { Authorization: token },
      //   }
      // );
      const response = await axios.get(
        `${API_BASE_URL}/unit`,
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      const options = response.data.unit.map((data) => ({
        value: data.id_unit,
        label: data.nama_unit,
      }));
      setOptionsUnit(options);
    } catch (error) {
      console.error("Error fetching unit:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data unit/unit",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const fetchKaryawan = async () => {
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
        `${API_BASE_URL}/karyawan/filters`,
        {
          id_unit: tempFilters.id_unit || [],
          id_gudang: tempFilters.id_gudang || [],
        },
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      // map response data ke format React Select
      const options = response.data.karyawan.map((karyawan) => ({
        value: karyawan.id_karyawan,
        label: karyawan.nama,
      }));

      setOptionsKaryawan(options);
    } catch (error) {
      console.error("Error fetching data:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data karyawan",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  const fetchJadwalShift = async () => {
    const now = new Date();
    const bulan =
      tempFilters.bulan || String(now.getMonth() + 1).padStart(2, "0");
    const tahun = tempFilters.tahun || now.getFullYear();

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
        `${API_BASE_URL}/jadwal-shift/filters`,
        {
          id_unit: tempFilters.id_unit || [],
          id_gudang: tempFilters.id_gudang || [],
          id_karyawan: tempFilters.id_karyawan || [],
          bulan, // pake default bulan di sini
          tahun, // pake default tahun di sini
        },
        { headers: { Authorization: token } }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setData(response.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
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
    fetchGudang();
    fetchJadwalShift();
    fetchUnit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (tempFilters.id_gudang?.length > 0) {
      // fetchUnit(tempFilters.id_gudang);
      fetchUnit();
    } else {
      setOptionsUnit([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tempFilters.id_gudang]);

  useEffect(() => {
    if (
      tempFilters.id_gudang?.length > 0 ||
      tempFilters.id_unit?.length > 0
    ) {
      fetchKaryawan();
    } else {
      setOptionsKaryawan([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tempFilters.id_unit, tempFilters.id_gudang]);

  useEffect(() => {
    setSelectedOptionsKaryawan([]);
  }, [tempFilters.id_unit]);

  const handleApplyFilter = () => {
    setFilters(tempFilters);
  };

  useEffect(() => {
    fetchJadwalShift();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  // DataTable Columns
  const columns = [
    {
      name: "No",
      selector: (row, index) => index + 1,
      width: "70px",
      center: true,
    },
    {
      name: "Nama Karyawan",
      selector: (row) => row.nama,
      sortable: true,
    },
    {
      name: "Gudang",
      selector: (row) => row.nama_gudang,
      sortable: true,
    },
    {
      name: "Unit",
      selector: (row) => row.nama_unit,
      sortable: true,
    },
    {
      name: "Status",
      selector: (row) => row.status,
      sortable: true,
    },
    {
      name: "Kantor",
      selector: (row) => row.nama_kantor,
      sortable: true,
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
                      Data Jadwal Bulanan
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
                  onClick={() => handleTemplateClick()}
                >
                  disini
                </button>{" "}
                untuk download template pembuatan Jadwal Bulanan.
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
                untuk menambahkan data Jadwal Bulanan.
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
                    {/* Filter Gudang */}
                    <div className="col-md-3 mb-3">
                      <label htmlFor="id_gudang" className="form-label">
                        Pilih Gudang
                      </label>
                      <Select
                        options={optionsGudang}
                        value={optionsGudang.filter((opt) =>
                          tempFilters.id_gudang?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            id_gudang: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                            // reset unit dan karyawan saat gudang ganti
                            id_unit: [],
                            id_karyawan: [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Gudang"
                      />
                    </div>

                    {/* Filter Unit / unit */}
                    <div className="col-md-3 mb-3">
                      <label htmlFor="id_unit" className="form-label">
                        Pilih Unit
                      </label>
                      <Select
                        options={optionsUnit}
                        value={optionsUnit.filter((opt) =>
                          tempFilters.id_unit?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            id_unit: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                            // reset karyawan saat unit ganti
                            id_karyawan: [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Unit"
                      />
                    </div>

                    {/* Filter Karyawan */}
                    <div className="col-md-3 mb-3">
                      <label htmlFor="id_karyawan" className="form-label">
                        Pilih Karyawan
                      </label>
                      <Select
                        options={optionsKaryawan}
                        value={optionsKaryawan.filter((opt) =>
                          tempFilters.id_karyawan?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            id_karyawan: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Karyawan"
                      />
                    </div>

                    {/* Filter Bulan */}
                    <div className="col-md-3 mb-3">
                      <label htmlFor="bulan" className="form-label">
                        Bulan
                      </label>
                      <select
                        className="form-select"
                        value={tempFilters.bulan || ""}
                        onChange={(e) =>
                          setTempFilters({
                            ...tempFilters,
                            bulan: e.target.value,
                          })
                        }
                      >
                        <option value="">Tampilkan Semua</option>
                        {bulanNama.map((nama, i) => {
                          const valueBulan = (i + 1)
                            .toString()
                            .padStart(2, "0");
                          return (
                            <option key={valueBulan} value={valueBulan}>
                              {nama}
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    {/* Filter Tahun */}
                    <div className="col-md-3 mb-3">
                      <label htmlFor="tahun" className="form-label">
                        Tahun
                      </label>
                      <select
                        className="form-select"
                        value={tempFilters.tahun || ""}
                        onChange={(e) =>
                          setTempFilters({
                            ...tempFilters,
                            tahun: e.target.value,
                          })
                        }
                      >
                        <option value="">Tampilkan Semua</option>
                        {[2025, 2026, 2027, 2028, 2029, 2030].map((tahun) => (
                          <option key={tahun} value={tahun}>
                            {tahun}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Tombol Tampilkan Data */}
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
                    <div className="col-md-3 col-sm-12 mb-3">
                      <label htmlFor="" className="form-label">
                        Proses
                      </label>
                      <button
                        className="btn btn-secondary w-100"
                        onClick={() => {
                          setTempFilters({
                            id_gudang: [],
                            id_unit: [],
                            id_karyawan: [],
                            bulan: "",
                            tahun: "",
                          });
                          setFilters({
                            id_gudang: [],
                            id_unit: [],
                            id_karyawan: [],
                            bulan: "",
                            tahun: "",
                          });
                        }}
                      >
                        RESET FILTER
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
                        <i className="bx bx-calendar fs-1 text-muted"></i>
                        <p className="mt-3 text-muted">
                          Tidak ada data jadwal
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
          detailData={detailData}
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
      {currentView === "template" && (
        <TemplatePage handleBackClick={handleBackClick} />
      )}
    </div>
  );
};

export default IndexPage;

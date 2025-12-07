import { useState, useEffect } from "react";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";
import PropTypes from "prop-types";

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");

  // State untuk data
  const [jadwalByShift, setJadwalByShift] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // State untuk options
  const [optionsKantor, setOptionsKantor] = useState([]);
  const [optionsGudang, setOptionsGudang] = useState([]);
  const [optionsUnit, setOptionsUnit] = useState([]);
  const [optionsKaryawan, setOptionsKaryawan] = useState([]);

  // State untuk filters
  const [filters, setFilters] = useState({
    id_kantor: [],
    id_gudang: [],
    id_unit: [],
    id_karyawan: [],
    tanggal_mulai: "",
    tanggal_selesai: "",
  });

  const [tempFilters, setTempFilters] = useState({
    ...filters,
  });

  // Dapatkan minggu ini secara default
  const getThisWeek = () => {
    const today = new Date();
    const first = today.getDate() - today.getDay();
    const last = first + 6;

    const firstday = new Date(today.setDate(first));
    const lastday = new Date(today.setDate(last));

    return {
      mulai: firstday.toISOString().split("T")[0],
      selesai: lastday.toISOString().split("T")[0],
    };
  };

  useEffect(() => {
    const week = getThisWeek();
    setTempFilters((prev) => ({
      ...prev,
      tanggal_mulai: week.mulai,
      tanggal_selesai: week.selesai,
    }));
  }, []);

  // Fetch Kantor
  const fetchKantor = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/kantor`, {
        headers: { Authorization: token },
      });
      const options = response.data.kantor.map((data) => ({
        value: data.id_kantor,
        label: data.nama_kantor,
      }));
      setOptionsKantor(options);
    } catch (error) {
      console.error("Error fetching kantor:", error);
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data kantor",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  // Fetch Gudang
  const fetchGudang = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/gudang/kantor/${tempFilters.id_kantor}`, {
        headers: { Authorization: token },
      });
      console.log(`Data Gudang: ${response.data}`);
      
      const options = response.data.map((data) => ({
        value: data.id_gudang,
        label: data.nama_gudang,
      }));
      setOptionsGudang(options);
    } catch (error) {
      console.error("Error fetching gudang:", error);
    }
  };

  // Fetch Unit
  const fetchUnit = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/unit`, {
        headers: { Authorization: token },
      });
      const options = response.data.unit.map((data) => ({
        value: data.id_unit,
        label: data.nama_unit,
      }));
      setOptionsUnit(options);
    } catch (error) {
      console.error("Error fetching unit:", error);
    }
  };

  // Fetch Karyawan berdasarkan filters
  const fetchKaryawan = async () => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/karyawan/filters`,
        {
          id_unit: tempFilters.id_unit || [],
          id_gudang: tempFilters.id_gudang || [],
          id_kantor: tempFilters.id_kantor || [],
        },
        {
          headers: { Authorization: token },
        }
      );

      const options = response.data.karyawan.map((karyawan) => ({
        value: karyawan.id_karyawan,
        label: karyawan.nama,
      }));
      setOptionsKaryawan(options);
    } catch (error) {
      console.error("Error fetching karyawan:", error);
    }
  };

  const getTodayDate = () => {
    return new Date().toISOString().split("T")[0];
  };

  useEffect(() => {
    const today = getTodayDate();
    setTempFilters((prev) => ({
      ...prev,
      tanggal_mulai: today,
      tanggal_selesai: today,
    }));
  }, []);

  const handleResetFilter = () => {
    const today = getTodayDate();
    setTempFilters({
      id_kantor: [],
      id_gudang: [],
      id_unit: [],
      id_karyawan: [],
      tanggal_mulai: today,
      tanggal_selesai: today,
    });
    setFilters({
      id_kantor: [],
      id_gudang: [],
      id_unit: [],
      id_karyawan: [],
      tanggal_mulai: today,
      tanggal_selesai: today,
    });
  };

  // Fungsi untuk navigasi hari sebelumnya
  const handlePreviousDay = () => {
    const currentDate = new Date(tempFilters.tanggal_mulai);
    currentDate.setDate(currentDate.getDate() - 1);
    const newDate = currentDate.toISOString().split("T")[0];
    setTempFilters({
      ...tempFilters,
      tanggal_mulai: newDate,
      tanggal_selesai: newDate,
    });
  };

  // Fungsi untuk navigasi hari berikutnya
  const handleNextDay = () => {
    const currentDate = new Date(tempFilters.tanggal_mulai);
    currentDate.setDate(currentDate.getDate() + 1);
    const newDate = currentDate.toISOString().split("T")[0];
    setTempFilters({
      ...tempFilters,
      tanggal_mulai: newDate,
      tanggal_selesai: newDate,
    });
  };

  // Fetch Jadwal Grouped By Shift
  const fetchJadwalByShift = async () => {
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

      const params = new URLSearchParams();

      if (tempFilters.id_kantor?.length > 0) {
        tempFilters.id_kantor.forEach((id) => params.append("id_kantor", id));
      }
      if (tempFilters.id_gudang?.length > 0) {
        tempFilters.id_gudang.forEach((id) => params.append("id_gudang", id));
      }
      if (tempFilters.id_unit?.length > 0) {
        tempFilters.id_unit.forEach((id) => params.append("id_unit", id));
      }
      if (tempFilters.id_karyawan?.length > 0) {
        tempFilters.id_karyawan.forEach((id) =>
          params.append("id_karyawan", id)
        );
      }
      if (tempFilters.tanggal_mulai) {
        params.append("tanggal_mulai", tempFilters.tanggal_mulai);
      }
      if (tempFilters.tanggal_selesai) {
        params.append("tanggal_selesai", tempFilters.tanggal_selesai);
      }

      const response = await axios.get(
        `${API_BASE_URL}/jadwal-shift/karyawan?${params.toString()}`,
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      setJadwalByShift(response.data.data);
    } catch (error) {
      console.error("Error fetching jadwal:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data jadwal",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchKantor();
    // fetchGudang();
    fetchUnit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // Fetch karyawan saat filter berubah
  useEffect(() => {
    if (
      tempFilters.id_kantor?.length > 0 ||
      tempFilters.id_gudang?.length > 0 ||
      tempFilters.id_unit?.length > 0
    ) {
      fetchKaryawan();
    } else {
      setOptionsKaryawan([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tempFilters.id_kantor, tempFilters.id_gudang, tempFilters.id_unit]);

  // Fetch Gudang saat filter kantor berubah
  useEffect(() => {
    if (tempFilters.id_kantor?.length > 0) {
      fetchGudang();
    } else {
      setOptionsGudang([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tempFilters.id_kantor]);

  // Fetch jadwal saat filters berubah
  useEffect(() => {
    if (tempFilters.tanggal_mulai && tempFilters.tanggal_selesai) {
      fetchJadwalByShift();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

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
      name: "Nama Karyawan",
      selector: (row) => row.nama,
      sortable: true,
    },
    {
      name: "Kantor",
      selector: (row) => row.kantor,
      sortable: true,
    },
    {
      name: "Gudang",
      selector: (row) => row.gudang,
      sortable: true,
    },
    {
      name: "Unit",
      selector: (row) => row.unit,
      sortable: true,
    },
    {
      name: "Tanggal",
      selector: (row) => row.tanggal,
      sortable: true,
    },
  ];

  // Custom styles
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
        },
      },
      stripedStyle: {
        backgroundColor: "#fafafa",
      },
    },
  };

  useEffect(() => {
    if (tempFilters.tanggal_mulai && tempFilters.tanggal_selesai) {
      fetchJadwalByShift();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tempFilters.tanggal_mulai, tempFilters.tanggal_selesai]);

  const paginationComponentOptions = {
    rowsPerPageText: "Baris per halaman",
    rangeSeparatorText: "dari",
    selectAllRowsItem: true,
    selectAllRowsItemText: "Semua",
  };

  return (
    <div>
      <div className="row">
        <div className="col-lg-12">
          <div className="mb-3">
            <div className="divider text-start fw-bold">
              <div className="divider-text">
                <span className="menu-header-text fs-6">
                  Jadwal Karyawan Berdasarkan Shift
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation dan Filter Button */}
        <div className="col-md-12 mb-3">
          <div className="row">
            <div className="col-md-3">
              <button
                className="btn btn-info w-100"
                onClick={handlePreviousDay}
              >
                <i className="bx bx-chevron-left"></i> HARI SEBELUMNYA
              </button>
            </div>
            <div className="col-md-6 text-center">
              <div className="btn btn-outline-primary w-100" disabled>
                <strong>
                  {new Date(tempFilters.tanggal_mulai).toLocaleDateString(
                    "id-ID",
                    {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    }
                  )}
                </strong>
              </div>
            </div>
            <div className="col-md-3">
              <button className="btn btn-info w-100" onClick={handleNextDay}>
                HARI BERIKUTNYA <i className="bx bx-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <button
            className="btn btn-primary w-100"
            onClick={() => setShowFilters((prev) => !prev)}
          >
            {showFilters ? "SEMBUNYIKAN FILTER" : "TAMPILKAN FILTER"}
          </button>
        </div>

        <div className="col-md-6 mb-3">
          <button
            className="btn btn-secondary w-100"
            onClick={handleResetFilter}
          >
            <i className="bx bx-reset"></i> KEMBALI KE HARI INI
          </button>
        </div>

        {/* Filter Section */}
        {showFilters && (
          <>
            <div className="col-lg-12 mb-3">
              <div className="row">
                {/* Filter Kantor */}
                <div className="col-md-3 mb-3">
                  <label htmlFor="id_kantor" className="form-label">
                    Pilih Kantor
                  </label>
                  <Select
                    options={optionsKantor}
                    value={optionsKantor.filter((opt) =>
                      tempFilters.id_kantor?.includes(opt.value)
                    )}
                    onChange={(selectedOptions) =>
                      setTempFilters({
                        ...tempFilters,
                        id_kantor: selectedOptions
                          ? selectedOptions.map((opt) => opt.value)
                          : [],
                      })
                    }
                    isClearable
                    isMulti
                    placeholder="Pilih Kantor"
                  />
                </div>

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
                      })
                    }
                    isClearable
                    isMulti
                    placeholder="Pilih Gudang"
                  />
                </div>

                {/* Filter Unit */}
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

                {/* Tombol Tampilkan Data */}
                <div className="col-md-12 mb-3">
                  <button
                    className="btn btn-primary w-100"
                    onClick={handleApplyFilter}
                  >
                    <i className="bx bx-search"></i> TAMPILKAN DATA
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Jadwal Grouped by Shift */}
        <div className="col-lg-12">
          {jadwalByShift && jadwalByShift.length > 0 ? (
            jadwalByShift.map((shiftData, shiftIndex) => (
              <div key={shiftIndex} className="mb-4">
                <div className="card">
                  <div className="card-header text-white">
                    <h5 className="mb-0">
                      <i className="bx bx-time-five"></i> {shiftData.shift}
                      <span className="badge bg-light text-dark float-end">
                        {shiftData.jam_masuk} - {shiftData.jam_pulang}
                      </span>
                    </h5>
                  </div>
                  <div className="card-body">
                    {shiftData.karyawan && shiftData.karyawan.length > 0 ? (
                      <DataTable
                        columns={columns}
                        data={shiftData.karyawan}
                        pagination
                        paginationComponentOptions={paginationComponentOptions}
                        customStyles={customStyles}
                        highlightOnHover
                        pointerOnHover
                        responsive
                        striped
                        noDataComponent={
                          <div className="text-center py-5">
                            <i className="bx bx-user-check fs-1 text-muted"></i>
                            <p className="mt-3 text-muted">
                              Tidak ada karyawan untuk shift ini
                            </p>
                          </div>
                        }
                      />
                    ) : (
                      <div className="text-center py-5">
                        <i className="bx bx-user-check fs-1 text-muted"></i>
                        <p className="mt-3 text-muted">
                          Tidak ada karyawan untuk shift ini
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="card">
              <div className="card-body">
                <div className="text-center py-5">
                  <i className="bx bx-calendar fs-1 text-muted"></i>
                  <p className="mt-3 text-muted">
                    Tidak ada data jadwal untuk periode ini
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

IndexPage.propTypes = {
  handleBackClick: PropTypes.func.isRequired,
};

export default IndexPage;

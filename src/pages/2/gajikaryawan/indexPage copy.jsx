import { useState, useEffect } from "react";
import AddPage from "./addPage";
import DetailPage from "./detailPage";
import TemplatePage from "./templatePage";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_user = localStorage.getItem("id_user");
  const [data, setData] = useState([]);
  const [currentView, setCurrentView] = useState("index");
  const [optionsDepartemen, setOptionsDepartemen] = useState([]);
  const [selectedOptionDepartemen, setSelectedOptionDepartemen] =
    useState(null);
  const [optionsUnit, setOptionsUnit] = useState([]);
  const [selectedOptionUnit, setSelectedOptionUnit] = useState(null);
  const [optionsKaryawan, setOptionsKaryawan] = useState([]);
  const [selectedOptionsKaryawan, setSelectedOptionsKaryawan] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [detailData, setDetailData] = useState({
    id_karyawan: null,
    bulan: null,
    tahun: null,
  });
  const [filters, setFilters] = useState({
    id_departemen: [],
    id_bagian: [],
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

  const fetchDepartemen = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/departemen`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.map((data) => ({
        value: data.id_departemen,
        label: data.nama_departemen,
      }));
      setOptionsDepartemen(options);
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

  const fetchBagian = async (id_departemenList) => {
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
        `${API_BASE_URL}/bagian/by-departemen`,
        { id_departemen: id_departemenList }, // dikirim sebagai array di body
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      const options = response.data.map((data) => ({
        value: data.id_bagian,
        label: data.nama_bagian,
      }));
      setOptionsUnit(options);
    } catch (error) {
      console.error("Error fetching bagian:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat menampilkan data unit/bagian",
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
          id_bagian: tempFilters.id_bagian || [],
          id_departemen: tempFilters.id_departemen || [],
        },
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      // map response data ke format React Select
      const options = response.data.map((karyawan) => ({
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
          id_bagian: tempFilters.id_bagian || [],
          id_departemen: tempFilters.id_departemen || [],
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
    fetchDepartemen();
    fetchJadwalShift();
  }, [token]);

  useEffect(() => {
    if (tempFilters.id_departemen?.length > 0) {
      fetchBagian(tempFilters.id_departemen);
    } else {
      setOptionsUnit([]);
    }
  }, [tempFilters.id_departemen]);

  useEffect(() => {
    if (
      tempFilters.id_departemen?.length > 0 ||
      tempFilters.id_bagian?.length > 0
    ) {
      fetchKaryawan();
    } else {
      setOptionsKaryawan([]);
    }
  }, [tempFilters.id_bagian, tempFilters.id_departemen]);

  useEffect(() => {
    setSelectedOptionsKaryawan([]);
  }, [tempFilters.id_bagian]);

  const handleApplyFilter = () => {
    setFilters(tempFilters);
  };

  useEffect(() => {
    fetchJadwalShift();
  }, [filters]);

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
                      Penggajian Karyawan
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
                untuk download template pembuatan Penggajian Karyawan.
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
                untuk menambahkan data Penggajian Karyawan.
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
                    {/* Filter Departemen */}
                    <div className="col-md-3 mb-3">
                      <label htmlFor="id_departemen" className="form-label">
                        Pilih Departemen
                      </label>
                      <Select
                        options={optionsDepartemen}
                        value={optionsDepartemen.filter((opt) =>
                          tempFilters.id_departemen?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            id_departemen: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                            // reset bagian dan karyawan saat departemen ganti
                            id_bagian: [],
                            id_karyawan: [],
                          })
                        }
                        isClearable
                        isMulti
                        placeholder="Pilih Departemen"
                      />
                    </div>

                    {/* Filter Unit / Bagian */}
                    <div className="col-md-3 mb-3">
                      <label htmlFor="id_bagian" className="form-label">
                        Pilih Unit
                      </label>
                      <Select
                        options={optionsUnit}
                        value={optionsUnit.filter((opt) =>
                          tempFilters.id_bagian?.includes(opt.value)
                        )}
                        onChange={(selectedOptions) =>
                          setTempFilters({
                            ...tempFilters,
                            id_bagian: selectedOptions
                              ? selectedOptions.map((opt) => opt.value)
                              : [],
                            // reset karyawan saat bagian ganti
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
                            id_departemen: [],
                            id_bagian: [],
                            id_karyawan: [],
                            bulan: "",
                            tahun: "",
                          });
                          setFilters({
                            id_departemen: [],
                            id_bagian: [],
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
              <div className="table-responsive text-nowrap">
                <table className="table">
                  <thead>
                    <tr
                      style={{ cursor: "pointer" }}
                      onClick={() => handlePageChange()}
                    >
                      <th style={{ width: "5px" }}>No</th>
                      <th>Nama Karyawan</th>
                      <th>Departemen</th>
                      <th>Unit</th>
                      <th>Status Karyawan</th>
                      <th>Kantor</th>
                    </tr>
                  </thead>
                  <tbody className="table-border-bottom-0">
                    {data.map((item, index) => (
                      <tr
                        key={item.id_karyawan}
                        style={{ cursor: "pointer" }}
                        onClick={() => handlePageChange(item)}
                      >
                        <td>{index + 1}</td>
                        <td>{item.nama}</td>
                        <td>{item.nama_departemen}</td>
                        <td>{item.nama_bagian}</td>
                        <td>
                          {item.keterangan_status_karyawan} (
                          {item.kode_status_karyawan})
                        </td>
                        <td>{item.nama_kantor}</td>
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

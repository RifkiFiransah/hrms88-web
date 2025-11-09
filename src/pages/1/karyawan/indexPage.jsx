import { useState, useEffect } from "react";
import AddPage from "./addPage";
import DetailPage from "./detailPage";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  // eslint-disable-next-line no-unused-vars
  const id_user = localStorage.getItem("id_user");
  const [data, setData] = useState([]);
  const [detailId, setDetailId] = useState(null);
  const [currentView, setCurrentView] = useState("index");
  const [optionsKantor, setOptionsKantor] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionKantor, setSelectedOptionKantor] = useState(null);
  // const [optionsGudang, setOptionsGudang] = useState([]);
  // const [selectedOptionGudang, setSelectedOptionGudang] = useState(null);
  const [optionsUnit, setOptionsUnit] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionUnit, setSelectedOptionUnit] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    id_kantor: localStorage.getItem("id_kantor") ? [parseInt(localStorage.getItem("id_kantor"))] : [],
    id_unit: localStorage.getItem("id_unit") ? [parseInt(localStorage.getItem("id_unit"))] : [],
  });
  const [tempFilters, setTempFilters] = useState({
    ...filters,
  });

  const handleAddClick = () => setCurrentView("add");

  const handlePageChange = (item) => {
    setDetailId(item || data[0]?.id_karyawan);
    setCurrentView("detail");
  };

  const handleBackClick = () => {
    setCurrentView("index");
    fetchKaryawan();
  };

  const fetchKantor = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/kantor`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.map((data) => ({
        value: data.id_kantor,
        label: data.nama_kantor,
      }));
      setOptionsKantor(options);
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
      const response = await axios.get(`${API_BASE_URL}/unit`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.map((data) => ({
        value: data.id_unit,
        label: data.nama_unit,
      }));
      setOptionsUnit(options);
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

  // const fetchUnit = async () => {
  //   let loadingTimeout;
  //   let loadingShown = false;

  //   try {
  //     loadingTimeout = setTimeout(() => {
  //       loadingShown = true;
  //       Swal.fire({
  //         title: "Mohon tunggu...",
  //         text: "Sedang memproses data",
  //         allowOutsideClick: false,
  //         didOpen: () => {
  //           Swal.showLoading();
  //         },
  //       });
  //     }, 1000);

  //     // const response = await axios.post(
  //     //   `${API_BASE_URL}/bagian/by-departemen`,
  //     //   { id_departemen: id_departemenList }, // dikirim sebagai array di body
  //     //   {
  //     //     headers: { Authorization: token },
  //     //   }
  //     // );
  //     const response = await axios.get(`${API_BASE_URL}/unit`, {
  //       headers: { Authorization: token },
  //     });

  //     clearTimeout(loadingTimeout);
  //     if (loadingShown && Swal.isVisible()) Swal.close();
  //     console.log(response);

  //     const options = response.data.map((data) => ({
  //       value: data.id_unit,
  //       label: data.nama_unit,
  //     }));
  //     setOptionsUnit(options);
  //   } catch (error) {
  //     console.error("Error fetching unit:", error);
  //     clearTimeout(loadingTimeout);
  //     if (loadingShown && Swal.isVisible()) Swal.close();

  //     Swal.fire({
  //       title: "Gagal",
  //       text: "Terjadi kesalahan saat menampilkan data unit/bagian",
  //       icon: "error",
  //       timer: 2000,
  //       showConfirmButton: false,
  //     });
  //   }
  // };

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
          id_kantor: tempFilters.id_kantor || [],
        },
        {
          headers: { Authorization: token },
        }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setData(response.data);
      console.log(tempFilters.id_kantor);
      console.log(tempFilters.id_unit);
      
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
    fetchKantor();
    fetchKaryawan();
    fetchUnit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // useEffect(() => {
  //   if (tempFilters.id_kantor?.length > 0) {
  //     fetchUnit(tempFilters.id_kantor);
  //   } else {
  //     setOptionsUnit([]);
  //   }
  // }, [tempFilters.id_kantor]);

  const handleApplyFilter = () => {
    setFilters(tempFilters); // ubah filter
  };

  useEffect(() => {
    fetchKaryawan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
                    <span className="menu-header-text fs-6">Data Karyawan</span>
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
                untuk menambahkan data Karyawan.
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
                    <div className="col-md-6 mb-3">
                      <label htmlFor="id_unit" className="form-label">
                        Pilih Unit
                      </label>
                      <Select
                        id="id_unit"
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
                        placeholder="Pilih Unit"
                        isClearable
                        isMulti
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
              <div className="table-responsive text-nowrap">
                <table className="table">
                  <thead>
                    <tr
                      onClick={() => handlePageChange()}
                      style={{ cursor: "pointer" }}
                    >
                      <th style={{ width: "5px" }}>No</th>
                      <th>Nama Karyawan</th>
                      <th>Kantor</th>
                      <th>Status</th>
                      <th>Status Karyawan</th>
                      <th>Gudang</th>
                    </tr>
                  </thead>
                  <tbody className="table-border-bottom-0">
                    {data.map((item, index) => (
                      <tr
                        key={item.id_karyawan}
                        onClick={() => handlePageChange(item.id_karyawan)}
                        style={{ cursor: "pointer" }}
                      >
                        <td>
                          <span>{index + 1}</span>
                        </td>
                        {/* <td>{item.nama}</td>
                        <td>{item.nama_kantor}</td>
                        <td>{item.nama_bagian}</td>
                        <td>
                          {item.keterangan_status_karyawan} (
                          {item.kode_status_karyawan})
                        </td>
                        <td>{item.nama_kantor}</td> */}
                        <td>{item.nama}</td>
                        <td>{item.nama_kantor}</td>
                        <td>
                          {item.status} (
                          {item.karyawan_sejak})
                        </td>
                        { item.role == "4" && (
                          <td>Karyawan</td>
                        ) || item.role == "3" && (
                          <td>Personalia</td>
                        ) || item.role == "2" && (
                          <td>Manager</td>
                        ) || (
                          <td>IT Support</td>
                        )}
                        <td>{item.nama_gudang}</td>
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

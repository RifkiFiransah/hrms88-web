import axios from "axios";
import { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import Swal from "sweetalert2";
import Select from "react-select";

const DetailPage = ({ detailId, handleBackClick }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_user = localStorage.getItem("id_user");
  const [formData, setFormData] = useState({
    nip: "",
    nama: "",
    email: "",
    no_hp: "",
    alamat: "",
    id_unit: null,
    created_by: id_user,
    default_shift_id: 1,
    is_deleted: 0,
    nik: "",
    tempat_lahir: "",
    tanggal_lahir: null,
    jenis_kelamin: null,
    status_pernikahan: null,
    id_gudang: null,
    username: "",
    role: 4,
    id_kantor: null,
    status_karyawan: 4,
    status: null,
    karyawan_sejak: null,
    updated_by: id_user,
  });

  const jenisKelaminOptions = [
    { value: "Laki-laki", label: "Laki-laki" },
    { value: "Perempuan", label: "Perempuan" },
  ];
  const [optionJenisKelamin, setOptionJenisKelamin] = useState([]);
  const [selectedOptionJenisKelamin, setSelectedOptionJenisKelamin] =useState(null);

  const statusPernikahanOptions = [
    { value: "Belum Menikah", label: "Belum Menikah" },
    { value: "Menikah", label: "Menikah" },
  ];
  const [optionsStatusPernikahan, setOptionsStatusPernikahan] = useState([]);
  const [selectedOptionStatusPernikahan, setSelectedOptionStatusPernikahan] =useState(null);

  const [optionsGudang, setOptionsGudang] = useState([]);
  const [selectedOptionGudang, setSelectedOptionGudang] = useState(null);

  const [optionsUnit, setOptionsUnit] = useState([]);
  const [selectedOptionUnit, setSelectedOptionUnit] = useState(null);

  const [optionsKantor, setOptionsKantor] = useState([]);
  const [selectedOptionKantor, setSelectedOptionKantor] = useState(null);

  const statusKaryawanOptions = [
    { value: 1, label: "IT Support" },
    { value: 2, label: "Manajer" },
    { value: 3, label: "Personalia" },
    { value: 4, label: "Karyawan" },
  ];
  const [optionsStatusKaryawan, setOptionsStatusKaryawan] = useState([]);
  const [selectedOptionStatusKaryawan, setSelectedOptionStatusKaryawan] = useState(null);

  const statusOptions = [
    { value: "Aktif", label: "Aktif" },
    { value: "Tidak Aktif", label: "Tidak Aktif" },
  ];
  const [optionsStatus, setOptionsStatus] = useState([]);
  const [selectedOptionStatus, setSelectedOptionStatus] = useState(null);

  const fetchJenisKelamin = async () => {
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
      // const response = await axios.get(`${API_BASE_URL}/jenis-kelamin`, {
      //   headers: { Authorization: token },
      // });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = jenisKelaminOptions.map((data) => ({
        value: data.value,
        label: data.label,
      }));
      setOptionJenisKelamin(options);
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

  const fetchStatus = async () => {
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
      // const response = await axios.get(`${API_BASE_URL}/agama`, {
      //   headers: { Authorization: token },
      // });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = statusOptions.map((data) => ({
        value: data.value,
        label: data.label,
      }));
      setOptionsStatus(options);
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

  const fetchStatusPernikahan = async () => {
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
      // const response = await axios.get(`${API_BASE_URL}/status-pernikahan`, {
      //   headers: { Authorization: token },
      // });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = statusPernikahanOptions.map((data) => ({
        value: data.value,
        label: data.label,
      }));
      setOptionsStatusPernikahan(options);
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
      const options = response.data.map((data) => ({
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
      const response = await axios.get(
        `${API_BASE_URL}/unit`,
        {
          headers: { Authorization: token },
        }
      );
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

  const fetchStatusKaryawan = async () => {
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
      // const response = await axios.get(`${API_BASE_URL}/status-karyawan`, {
      //   headers: { Authorization: token },
      // });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = statusKaryawanOptions.map((data) => ({
        value: data.value,
        label: data.label,
        // label: `${data.kode_status_karyawan} (${data.keterangan_status_karyawan})`,
      }));
      setOptionsStatusKaryawan(options);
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

  const fetchProfile = async (id_karyawan) => {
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
        `${API_BASE_URL}/karyawan/${id_karyawan}`,
        {
          headers: { Authorization: token },
        }
      );
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      setFormData(response.data);
      console.log("Data Karyawan : ", response.data);
      setSelectedOptionGudang({
        value: response.data.id_gudang,
        label: response.data.nama_gudang,
      });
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

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleDeleteRow = async () => {
    const result = await Swal.fire({
      title: "Konfirmasi",
      text: `Apakah data Karyawan akan dihapus?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Hapus",
      cancelButtonText: "Batal",
    });
    if (result.isConfirmed) {
      const payload = {
        updated_by: id_user,
      };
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
        await axios.delete(
          `${API_BASE_URL}/karyawan/${detailId}`,
          {
            headers: { Authorization: token },
            data: payload,
          }
        );
        clearTimeout(loadingTimeout);
        if (loadingShown && Swal.isVisible()) Swal.close();
        Swal.fire({
          title: "Berhasil",
          text: "Data Karyawan dihapus",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        }).then(() => {
          handleBackClick();
        });
      } catch (error) {
        console.error("Error update data:", error);
        clearTimeout(loadingTimeout);
        if (loadingShown && Swal.isVisible()) Swal.close();
        Swal.fire({
          title: "Gagal",
          text: "Terjadi kesalahan saat menghapus data",
          icon: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    }
  };

  const handleSave = async () => {
    const {
      id_karyawan,
      id_user,
      role: status_karyawan,
      nip,
      nama,
      email,
      no_hp,
      alamat,
      id_unit,
      updated_at,
      updated_by,
      default_shift_id,
      nik,
      tempat_lahir,
      tanggal_lahir,
      jenis_kelamin,
      status_pernikahan,
      username,
      id_kantor,
      status,
      karyawan_sejak,
    } = formData;

    const payload = {
      id_karyawan,
      id_user,
      role: status_karyawan,
      nip,
      nama,
      email,
      no_hp,
      alamat,
      id_unit,
      updated_at,
      updated_by,
      default_shift_id,
      nik,
      tempat_lahir,
      tanggal_lahir,
      jenis_kelamin,
      status_pernikahan,
      status,
      username,
      id_kantor,
      status_karyawan,
      karyawan_sejak,
    };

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

      await axios.put(
        `${API_BASE_URL}/karyawan/${detailId}`,
        payload,
        {
          headers: { Authorization: token },
        }
      );

      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Berhasil",
        text: "Data berhasil diperbarui",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      }).then(() => {
        handleBackClick();
      });
    } catch (error) {
      console.error("Error update data:", error);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();

      Swal.fire({
        title: "Gagal",
        text: "Terjadi kesalahan saat memperbarui data",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  useEffect(() => {
    fetchJenisKelamin();
    fetchStatus();
    fetchStatusPernikahan();
    fetchGudang();
    fetchKantor();
    fetchStatusKaryawan();
    fetchUnit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    fetchProfile(detailId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, detailId]);

  // useEffect(() => {
  //   if (selectedOptionDepartemen) {
  //     fetchBagian(selectedOptionDepartemen.value);
  //   }
  // }, [selectedOptionDepartemen]);

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="mb-3">
          <div className="divider text-start fw-bold">
            <div className="divider-text">
              <span className="menu-header-text fs-6">
                Detail Data Karyawan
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
            onClick={handleBackClick}
          >
            disini
          </button>{" "}
          untuk kembali ke menu utama Karyawan.
        </div>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nip" className="form-label">
          Nomor Induk Karyawan
        </label>
        <input
          id="nip"
          type="number"
          className="form-control"
          placeholder="000000000000"
          value={formData.nip || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nik" className="form-label">
          Nomor Induk Kependudukan
        </label>
        <input
          type="number"
          className="form-control"
          id="nik"
          placeholder="000000000000"
          value={formData.nik || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nama" className="form-label">
          Nama Lengkap
        </label>
        <input
          id="nama"
          type="text"
          className="form-control"
          placeholder="NAMA LENGKAP"
          value={formData.nama || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="tempat_lahir" className="form-label">
          Tempat Lahir
        </label>
        <input
          id="tempat_lahir"
          type="text"
          className="form-control"
          placeholder="TEMPAT LAHIR"
          value={formData.tempat_lahir || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="tanggal_lahir" className="form-label">
          Tanggal Lahir
        </label>
        <input
          type="date"
          className="form-control text-uppercase"
          id="tanggal_lahir"
          placeholder="DD/MM/YYYY"
          value={formData.tanggal_lahir || null}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="jenis_kelamin" className="form-label">
          Jenis Kelamin
        </label>
        <Select
          id="jenis_kelamin"
          options={optionJenisKelamin}
          value={optionJenisKelamin.find(
            (option) => option.value === formData.jenis_kelamin
          )}
          onChange={(selected) => {
            setSelectedOptionJenisKelamin(selected);
            setFormData((prev) => ({
              ...prev,
              jenis_kelamin: selected?.value || null,
            }));
          }}
          placeholder="Pilih Jenis Kelamin"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="status_pernikahan" className="form-label">
          Status Pernikahan
        </label>
        <Select
          id="agama"
          options={optionsStatusPernikahan}
          value={optionsStatusPernikahan.find(
            (option) => option.value === formData.status_pernikahan
          )}
          onChange={(selected) => {
            setSelectedOptionStatusPernikahan(selected);
            setFormData((prev) => ({
              ...prev,
              status_pernikahan: selected?.value || null,
            }));
          }}
          placeholder="Pilih Status Pernikahan"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="id_gudang" className="form-label">
          Gudang
        </label>
        <Select
          id="id_gudang"
          options={optionsGudang}
          value={optionsGudang.find(
            (option) => option.value === formData.id_gudang
          )}
          onChange={(selected) => {
            setSelectedOptionGudang(selected);
            setFormData((prev) => ({
              ...prev,
              id_gudang: selected?.value || null,
            }));
          }}
          placeholder="Pilih Departemen"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="id_unit" className="form-label">
          Unit
        </label>
        <Select
          id="id_unit"
          options={optionsUnit}
          value={optionsUnit.find(
            (option) => option.value === formData.id_unit
          )}
          onChange={(selected) => {
            setSelectedOptionUnit(selected);
            setFormData((prev) => ({
              ...prev,
              id_unit: selected?.value || null,
            }));
          }}
          placeholder="Pilih Unit"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="id_kantor" className="form-label">
          Kantor
        </label>
        <Select
          id="id_kantor"
          options={optionsKantor}
          value={optionsKantor.find(
            (option) => option.value === formData.id_kantor
          )}
          onChange={(selected) => {
            setSelectedOptionKantor(selected);
            setFormData((prev) => ({
              ...prev,
              id_kantor: selected?.value || null,
            }));
          }}
          placeholder="Pilih Kantor"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="status_karyawan" className="form-label">
          Status Karyawan 
        </label>
        <Select
          id="status_karyawan"
          options={optionsStatusKaryawan}
          value={optionsStatusKaryawan.find(
            (option) => option.value === parseInt(formData.role)
          )}
          onChange={(selected) => {
            setSelectedOptionStatusKaryawan(selected);
            setFormData((prev) => ({
              ...prev,
              status_karyawan: selected?.value || null,
              role: selected?.value || null,
            }));
          }}
          placeholder="Pilih Status Karyawan"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="status" className="form-label">
          Status 
        </label>
        <Select
          id="status"
          options={optionsStatus}
          value={optionsStatus.find(
            (option) => option.value === formData.status
          )}
          onChange={(selected) => {
            setSelectedOptionStatusKaryawan(selected);
            setFormData((prev) => ({
              ...prev,
              status: selected?.value || null,
            }));
          }}
          placeholder="Pilih Status Karyawan"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="karyawan_sejak" className="form-label">
          Karyawan Sejak
        </label>
        <input
          id="karyawan_sejak"
          type="date"
          className="form-control text-uppercase"
          placeholder="000000000000"
          value={formData.karyawan_sejak || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">
              Informasi Kontak dan Alamat
            </span>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="form-control"
          placeholder="email@email.com"
          value={formData.email || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="username" className="form-label">
          Username
        </label>
        <input
          type="text"
          className="form-control"
          id="username"
          placeholder="Username"
          value={formData.username || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="no_hp" className="form-label">
          Nomor Telpon
        </label>
        <input
          id="no_hp"
          className="form-control"
          type="text"
          placeholder="0000000000000"
          value={formData.no_hp || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-12 col-md-12 col-sm-12 mb-3">
        <label htmlFor="alamat" className="form-label">
          Alamat Lengkap
        </label>
        <textarea
          className="form-control"
          id="alamat"
          rows="3"
          value={formData.alamat || ""}
          onChange={handleChange}
        ></textarea>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="proses" className="form-label">
          Proses
        </label>
        <button className="btn btn-primary w-100" onClick={handleSave}>
          SIMPAN DATA
        </button>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="proses" className="form-label">
          Proses
        </label>
        <button className="btn btn-danger w-100" onClick={handleDeleteRow}>
          HAPUS DATA
        </button>
      </div>
    </div>
  );
};

DetailPage.propTypes = {
  detailId: PropTypes.number.isRequired,
  handleBackClick: PropTypes.func.isRequired,
};

export default DetailPage;

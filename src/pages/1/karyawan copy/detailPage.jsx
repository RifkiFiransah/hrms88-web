import axios from "axios";
import { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import Swal from "sweetalert2";
import Select from "react-select";

const DetailPage = ({ detailId, handleBackClick }) => {
  console.log("Detail ID: ", detailId);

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
    provinsi: null,
    kabupaten_kota: null,
    kecamatan: null,
    desa_kelurahan: null,
    kode_provinsi: 0,
    kode_kabupaten_kota: 0,
    kode_kecamatan: 0,
    kode_desa_kelurahan: 0,
    dusun: "",
    rw: "",
    rt: "",
  });

  const jenisKelaminOptions = [
    { value: "Laki-laki", label: "Laki-laki" },
    { value: "Perempuan", label: "Perempuan" },
  ];
  const [optionJenisKelamin, setOptionJenisKelamin] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionJenisKelamin, setSelectedOptionJenisKelamin] =
    useState(null);

  const statusPernikahanOptions = [
    { value: "Belum Menikah", label: "Belum Menikah" },
    { value: "Menikah", label: "Menikah" },
  ];
  const [optionsStatusPernikahan, setOptionsStatusPernikahan] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionStatusPernikahan, setSelectedOptionStatusPernikahan] =
    useState(null);

  const [optionsGudang, setOptionsGudang] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionGudang, setSelectedOptionGudang] = useState(null);

  const [optionsUnit, setOptionsUnit] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionUnit, setSelectedOptionUnit] = useState(null);

  const [optionsKantor, setOptionsKantor] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionKantor, setSelectedOptionKantor] = useState(null);

  const statusKaryawanOptions = [
    { value: 1, label: "IT Support" },
    { value: 2, label: "Manajer" },
    { value: 3, label: "Personalia" },
    { value: 4, label: "Karyawan" },
  ];
  const [optionsStatusKaryawan, setOptionsStatusKaryawan] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionStatusKaryawan, setSelectedOptionStatusKaryawan] =
    useState(null);

  const statusOptions = [
    { value: "Aktif", label: "Aktif" },
    { value: "Tidak Aktif", label: "Tidak Aktif" },
  ];
  const [optionsStatus, setOptionsStatus] = useState([]);
  // eslint-disable-next-line no-unused-vars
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

  const [optionsProvinsi, setOptionsProvinsi] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionProvinsi, setSelectedOptionProvinsi] = useState(null);

  const [optionsKabupaten, setOptionsKabupaten] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionKabupaten, setSelectedOptionKabupaten] = useState(null);

  const [optionsKecamatan, setOptionsKecamatan] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionKecamatan, setSelectedOptionKecamatan] = useState(null);

  const [optionsDesa, setOptionsDesa] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionDesa, setSelectedOptionDesa] = useState(null);

  const fetchProvinsi = async () => {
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
      const response = await axios.get(`${API_BASE_URL}/provinsi`, {
        headers: { Authorization: token },
      });
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = response.data.provinsi.map((data) => ({
        value: data.kode_provinsi,
        label: data.nama_provinsi,
      }));
      setOptionsProvinsi(options);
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

  const fetchKabupaten = useCallback(
    async (kode_provinsi) => {
      if (!kode_provinsi) return;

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
          `${API_BASE_URL}/kabupaten-kota/${kode_provinsi}`,
          {
            headers: { Authorization: token },
          }
        );
        clearTimeout(loadingTimeout);
        if (loadingShown && Swal.isVisible()) Swal.close();
        const options = response.data.kabupatenKota.map((data) => ({
          value: data.kode_kabupaten_kota,
          label: data.nama_kabupaten_kota,
        }));
        setOptionsKabupaten(options);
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
    },
    [API_BASE_URL, token]
  );

  const fetchKecamatan = useCallback(
    async (kode_kabupaten_kota) => {
      if (!kode_kabupaten_kota) return;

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
          `${API_BASE_URL}/kecamatan/${kode_kabupaten_kota}`,
          {
            headers: { Authorization: token },
          }
        );
        clearTimeout(loadingTimeout);
        if (loadingShown && Swal.isVisible()) Swal.close();
        const options = response.data.kecamatan.map((data) => ({
          value: data.kode_kecamatan,
          label: data.nama_kecamatan,
        }));
        setOptionsKecamatan(options);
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
    },
    [API_BASE_URL, token]
  );

  const fetchDesa = useCallback(
    async (kode_kecamatan) => {
      if (!kode_kecamatan) return;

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
          `${API_BASE_URL}/desa-kelurahan/${kode_kecamatan}`,
          {
            headers: { Authorization: token },
          }
        );
        clearTimeout(loadingTimeout);
        if (loadingShown && Swal.isVisible()) Swal.close();
        const options = response.data.desaKelurahan.map((data) => ({
          value: data.kode_desa_kelurahan,
          label: data.nama_desa_kelurahan,
        }));
        setOptionsDesa(options);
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
    },
    [API_BASE_URL, token]
  );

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

  const fetchGudang = useCallback(
    async (id_kantor) => {
      if (!id_kantor) {
        setOptionsGudang([]);
        return;
      }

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
          `${API_BASE_URL}/gudang/kantor/${id_kantor}`,
          {
            headers: { Authorization: token },
          }
        );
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
    },
    [API_BASE_URL, token]
  );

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
      const options = response.data.unit.map((data) => ({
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
      const options = response.data.kantor.map((data) => ({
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
      setSelectedOptionProvinsi({
        value: response.data.kode_provinsi,
        label: response.data.nama_provinsi,
      });
      setSelectedOptionKabupaten({
        value: response.data.kode_kabupaten_kota,
        label: response.data.nama_kabupaten_kota,
      });
      setSelectedOptionKecamatan({
        value: response.data.kode_kecamatan,
        label: response.data.nama_kecamatan,
      });
      setSelectedOptionDesa({
        value: response.data.kode_desa_kelurahan,
        label: response.data.nama_desa_kelurahan,
      });
      setFormData((prev) => ({
        ...prev,
        provinsi: response.data.kode_provinsi,
        kabupaten_kota: response.data.kode_kabupaten_kota,
        kecamatan: response.data.kode_kecamatan,
        desa_kelurahan: response.data.kode_desa_kelurahan,
      }));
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
        await axios.delete(`${API_BASE_URL}/karyawan/${detailId}`, {
          headers: { Authorization: token },
          data: payload,
        });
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
      kode_desa_kelurahan,
      dusun,
      rw,
      rt,
      username,
      id_kantor,
      id_gudang,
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
      kode_desa_kelurahan,
      dusun,
      rw,
      rt,
      status,
      username,
      id_kantor,
      id_gudang,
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

      console.log("Payload Update Karyawan: ", payload);

      await axios.put(`${API_BASE_URL}/karyawan/${detailId}`, payload, {
        headers: { Authorization: token },
      });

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
    // fetchGudang();
    fetchKantor();
    fetchStatusKaryawan();
    fetchUnit();
    fetchProvinsi();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (formData.id_kantor) {
      fetchGudang(formData.id_kantor);
    } else {
      setOptionsGudang([]);
      setFormData((prev) => ({ ...prev, id_gudang: null }));
    }
  }, [formData.id_kantor, fetchGudang]);

  useEffect(() => {
    fetchProfile(detailId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, detailId]);

  useEffect(() => {
    if (formData.provinsi) {
      fetchKabupaten(formData.provinsi);
    }
  }, [formData.provinsi, fetchKabupaten]);

  useEffect(() => {
    if (formData.kabupaten_kota) {
      fetchKecamatan(formData.kabupaten_kota);
    }
  }, [formData.kabupaten_kota, fetchKecamatan]);

  useEffect(() => {
    if (formData.kecamatan) {
      fetchDesa(formData.kecamatan);
    }
  }, [formData.kecamatan, fetchDesa]);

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
              id_gudang: null,
            }));
          }}
          placeholder="Pilih Kantor"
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
          placeholder="Pilih Gudang"
          isDisabled={!formData.id_kantor}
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
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="provinsi" className="form-label">
          Provinsi
        </label>
        <Select
          id="provinsi"
          options={optionsProvinsi}
          value={optionsProvinsi.find(
            (option) => option.value === formData.provinsi
          )}
          onChange={(selected) => {
            setSelectedOptionProvinsi(selected);
            setFormData((prev) => ({
              ...prev,
              provinsi: selected?.value || null,
              kabupaten_kota: null, // reset kabupaten when provinsi changes
              kecamatan: null, // reset kecamatan when provinsi changes
              kode_desa_kelurahan: null, // reset desa when provinsi changes
            }));
          }}
          placeholder="Pilih Provinsi"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="kabupaten_kota" className="form-label">
          Kabupaten/Kota
        </label>
        <Select
          id="kabupaten_kota"
          options={optionsKabupaten}
          value={optionsKabupaten.find(
            (option) => option.value === formData.kabupaten_kota
          )}
          onChange={(selected) => {
            setSelectedOptionKabupaten(selected);
            setFormData((prev) => ({
              ...prev,
              kabupaten_kota: selected?.value || null,
              kecamatan: null, // reset kecamatan when kabupaten changes
              kode_desa_kelurahan: null, // reset desa when kabupaten changes
            }));
          }}
          placeholder="Pilih Kabupaten/Kota"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="kecamatan" className="form-label">
          Kecamatan
        </label>
        <Select
          id="kecamatan"
          options={optionsKecamatan}
          value={optionsKecamatan.find(
            (option) => option.value === formData.kecamatan
          )}
          onChange={(selected) => {
            setSelectedOptionKecamatan(selected);
            setFormData((prev) => ({
              ...prev,
              kecamatan: selected?.value || null,
              kode_desa_kelurahan: null, // reset desa when kecamatan changes
            }));
          }}
          placeholder="Pilih Kecamatan"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="desa_kelurahan" className="form-label">
          Desa/Kelurahan
        </label>
        <Select
          id="desa_kelurahan"
          options={optionsDesa}
          value={optionsDesa.find(
            (option) => option.value === formData.kode_desa_kelurahan
          )}
          onChange={(selected) => {
            setSelectedOptionDesa(selected);
            setFormData((prev) => ({
              ...prev,
              kode_desa_kelurahan: selected?.value || null,
            }));
          }}
          placeholder="Pilih Desa/Kelurahan"
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="dusun" className="form-label">
          Dusun
        </label>
        <input
          id="dusun"
          type="text"
          className="form-control"
          placeholder="Dusun Desa/Kelurahan"
          value={formData.dusun || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="rw" className="form-label">
          RW
        </label>
        <input
          id="rw"
          type="text"
          className="form-control"
          placeholder="RW Desa/Kelurahan"
          value={formData.rw || ""}
          onChange={handleChange}
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="rt" className="form-label">
          RT
        </label>
        <input
          id="rt"
          type="text"
          className="form-control"
          placeholder="RT Desa/Kelurahan"
          value={formData.rt || ""}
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

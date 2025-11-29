import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";

const IndexPage = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");
  const id_karyawan = localStorage.getItem("id_karyawan");
  const id_role = localStorage.getItem("id_role");
  const id_user = localStorage.getItem("id_user");

  const jenisKelamins = [
    { value: "Laki-laki", label: "Laki-laki" },
    { value: "Perempuan", label: "Perempuan" },
  ];
  const [optionJenisKelamin, setOptionJenisKelamin] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionJenisKelamin, setSelectedOptionJenisKelamin] =
    useState(null);

  // const statusPernikahans = [
  //   { value: "Belum Menikah", label: "Belum Menikah" },
  //   { value: "Menikah", label: "Menikah" },
  // ];
  const [optionsStatusPernikahan, setOptionsStatusPernikahan] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionStatusPernikahan, setSelectedOptionStatusPernikahan] =
    useState(null);

  const [optionsKantor, setOptionsKantor] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionKantor, setSelectedOptionKantor] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [optionsUnit, setOptionsUnit] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionUnit, setSelectedOptionUnit] = useState(null);
  const [optionsGudang, setOptionsGudang] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionGudang, setSelectedOptionGudang] = useState(null);
  const [optionsStatusKaryawan, setOptionsStatusKaryawan] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [selectedOptionStatusKaryawan, setSelectedOptionStatusKaryawan] =
    useState(null);

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [formData, setFormData] = useState({
    id_karyawan: id_karyawan,
    nip: "",
    nama: "",
    email: "",
    no_hp: "",
    alamat: "",
    // id_bagian: null,
    id_user: id_user,
    created_at: "",
    created_by: null,
    updated_at: "",
    updated_by: null,
    default_shift_id: null,
    is_deleted: 0,
    nik: "",
    tempat_lahir: "",
    tanggal_lahir: null,
    jenis_kelamin: null,
    golongan_darah: null,
    agama: null,
    status_pernikahan: null,
    kode_desa_kelurahan: "",
    id_kantor: null,
    nama_kantrid_kantor: "",
    // nama_bagian: "",
    username: "",
    password: "",
    provinsi: "",
    kabupaten_kota: "",
    kecamatan: "",
    desa_kelurahan: "",
    dusun: "",
    rw: "",
    rt: "",
    // nama_desa_kelurahan: null,
    // kode_kecamatan: null,
    // nama_kecamatan: null,
    // kode_kabupaten_kota: null,
    // nama_kabupaten_kota: null,
    role: id_role,
    id_gudang: null,
    // id_pendidikan: null,
    status_karyawan: null,
    karyawan_sejak: null,
  });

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
      const options = jenisKelamins.map((data) => ({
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

  const jenisStatusPernikahan = [
    { value: "Belum Menikah", label: "Belum Menikah" },
    { value: "Menikah", label: "Menikah" },
  ];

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
      const options = jenisStatusPernikahan.map((data) => ({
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

  const statusKaryawans = [
    { value: "Aktif", label: "Aktif" },
    { value: "Tidak Aktif", label: "Tidak Aktif" },
  ];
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
      // console.log(response.data);
      clearTimeout(loadingTimeout);
      if (loadingShown && Swal.isVisible()) Swal.close();
      const options = statusKaryawans.map((data) => ({
        value: data.value,
        label: data.label,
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
      setSelectedOptionKantor({
        value: response.data.id_kantor,
        label: response.data.nama_kantor,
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

  const handleSave = async () => {
    const {
      id_karyawan,
      id_user,
      role: id_role,
      nip,
      nama,
      email,
      no_hp,
      alamat,
      // id_bagian,
      updated_at,
      updated_by,
      default_shift_id,
      nik,
      tempat_lahir,
      tanggal_lahir,
      jenis_kelamin,
      // golongan_darah,
      // agama,
      status_pernikahan,
      kode_desa_kelurahan,
      dusun,
      rw,
      rt,
      // kode_desa_kelurahan,
      username,
      id_gudang,
      // id_pendidikan,
      status_karyawan,
      karyawan_sejak,
    } = formData;

    const payload = {
      id_karyawan,
      id_user,
      role: id_role,
      nip,
      nama,
      email,
      no_hp,
      alamat,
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

      // eslint-disable-next-line no-unused-vars
      const response = await axios.put(
        `${API_BASE_URL}/karyawan/${id_karyawan}`,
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
    fetchStatusPernikahan();
    fetchGudang();
    fetchKantor();
    fetchStatusKaryawan();
    fetchProfile(id_karyawan);
    fetchProvinsi();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, id_karyawan]);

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

  const handleChangePassword = async () => {
    try {
      // Validasi basic
      if (
        !passwordForm.oldPassword ||
        !passwordForm.newPassword ||
        !passwordForm.confirmPassword
      ) {
        return Swal.fire({
          title: "Gagal",
          text: "Data gagal diperbarui",
          icon: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      }

      if (passwordForm.newPassword !== passwordForm.confirmPassword) {
        return Swal.fire({
          title: "Gagal",
          text: "Password baru dan konfirmasi tidak sama",
          icon: "error",
          timer: 2000,
          showConfirmButton: false,
        });
      }

      // Request ke API
      // eslint-disable-next-line no-unused-vars
      const response = await axios.put(
        `${API_BASE_URL}/karyawan/${formData.id_karyawan}/ganti-password`,
        {
          old_password: passwordForm.oldPassword,
          new_password: passwordForm.newPassword,
        },
        {
          headers: { Authorization: token },
        }
      );

      Swal.fire({
        title: "Berhasil",
        text: "Data berhasil diperbarui",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });

      // Reset form password
      setPasswordForm({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        title: "Gagal",
        text: "Data gagal diperbarui",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">Profile Karyawan</span>
          </div>
        </div>
      </div>
      <div className="col-lg-12">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">Data Diri</span>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="nip" className="form-label">
          Nomor Induk Karyawan
        </label>
        <input
          type="text"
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
          type="text"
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
          isDisabled={true}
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
          isDisabled
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="status" className="form-label">
          Status Karyawan
        </label>
        <Select
          id="status"
          options={optionsStatusKaryawan}
          value={optionsStatusKaryawan.find(
            (option) => option.value === formData.status
          )}
          onChange={(selected) => {
            setSelectedOptionKantor(selected);
            setFormData((prev) => ({
              ...prev,
              status: selected?.value || null,
            }));
          }}
          placeholder="Pilih Status Karyawan"
          isDisabled
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="karyawan_sejak" className="form-label">
          Karyawan Sejak
        </label>
        <input
          type="date"
          className="form-control"
          placeholder="000000000000"
          value={formData.karyawan_sejak || ""}
          onChange={handleChange}
          readOnly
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
          type="username"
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
      <div className="col-12 mt-4">
        <div className="divider text-start fw-bold">
          <div className="divider-text">
            <span className="menu-header-text fs-6">Ganti Password</span>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="old_password" className="form-label">
          Password Lama
        </label>
        <input
          type="password"
          id="old_password"
          className="form-control"
          placeholder="Masukkan password lama"
          value={passwordForm.oldPassword}
          onChange={(e) =>
            setPasswordForm((prev) => ({
              ...prev,
              oldPassword: e.target.value,
            }))
          }
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="new_password" className="form-label">
          Password Baru
        </label>
        <input
          type="password"
          id="new_password"
          className="form-control"
          placeholder="Masukkan password baru"
          value={passwordForm.newPassword}
          onChange={(e) =>
            setPasswordForm((prev) => ({
              ...prev,
              newPassword: e.target.value,
            }))
          }
        />
      </div>
      <div className="col-lg-3 col-md-3 col-sm-12 mb-3">
        <label htmlFor="confirm_password" className="form-label">
          Konfirmasi Password Baru
        </label>
        <input
          type="password"
          id="confirm_password"
          className="form-control"
          placeholder="Ulangi password baru"
          value={passwordForm.confirmPassword}
          onChange={(e) =>
            setPasswordForm((prev) => ({
              ...prev,
              confirmPassword: e.target.value,
            }))
          }
        />
      </div>

      <div className="col-lg-3 col-md-3 col-sm-12 mb-3 d-flex align-items-end">
        <button
          className="btn btn-primary w-100"
          onClick={handleChangePassword}
        >
          GANTI PASSWORD
        </button>
      </div>
    </div>
  );
};

export default IndexPage;

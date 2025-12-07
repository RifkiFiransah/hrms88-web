const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-light border-top">
      <div className="container-xxl py-4">
        {/* Main Content */}
        <div className="row align-items-center mb-3">
          {/* Left - Logo */}
          <div className="col-md-4">
            <div className="d-flex align-items-center gap-2">
              <div>
                <h6 className="mb-0" style={{ fontWeight: "600", fontSize: "14px" }}>HRM System</h6>
                <small className="text-muted">Human Resource Management</small>
              </div>
            </div>
          </div>

          {/* Center - Links */}
          <div className="col-md-4 text-center">
            
          </div>

          {/* Right - Social */}
          <div className="col-md-4 text-md-end text-center">
            {/* <a href="#" className="text-muted me-2" style={{ fontSize: "18px", textDecoration: "none" }}><i className="bx bxl-facebook"></i></a>
            <a href="#" className="text-muted me-2" style={{ fontSize: "18px", textDecoration: "none" }}><i className="bx bxl-twitter"></i></a>
            <a href="#" className="text-muted" style={{ fontSize: "18px", textDecoration: "none" }}><i className="bx bxl-instagram"></i></a> */}
            <span className="text-decoration-none text-muted me-3" style={{ fontSize: "13px" }}>Dashboard</span>
            <span className="text-decoration-none text-muted me-3" style={{ fontSize: "13px" }}>Tentang</span>
            <span className="text-decoration-none text-muted me-3" style={{ fontSize: "13px" }}>Bantuan</span>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-3" style={{ backgroundColor: "#e5e7eb" }} />

        {/* Bottom */}
        <div className="row align-items-center">
          <div className="col-md-6">
            <small className="text-muted">© {currentYear} <span className="fw-600">PT Delapan Delapan Logistics</span>. All rights reserved.</small>
          </div>
          <div className="col-md-6 text-end">
            <small className="text-muted">Kerja Praktek Kelompok 56 <span style={{ color: "#6366f1", fontWeight: "600" }}>UNIKU FKOM TI</span></small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
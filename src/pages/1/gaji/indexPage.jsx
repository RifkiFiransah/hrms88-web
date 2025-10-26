import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Select from "react-select";
import Swal from "sweetalert2";

const IndexPage = () => {
  const [currentView, setCurrentView] = useState("index");

  const downloadPDF = () => {
    const link = document.createElement("a");
    link.href = "/assets/pdf/slip.pdf";
    link.download = "slip.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      {currentView === "index" && (
        <>
          <div className="row">
            <div className="col-lg-12 mb-3">
              <div className="mb-3">
                <div className="divider text-start fw-bold">
                  <div className="divider-text">
                    <span className="menu-header-text fs-6">
                      Data Slip Gaji
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="table-responsive text-nowrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th style={{ width: "5px" }}>No</th>
                      <th style={{ width: "150px" }}>Alokasi</th>
                      <th style={{ width: "150px" }} >Nominal</th>
                      <th>Slip Gaji</th>
                    </tr>
                  </thead>
                  <tbody className="table-border-bottom-0">
                    <tr>
                      <td>
                        <span>1</span>
                      </td>
                      <td>Juni 2025</td>
                      <td className="text-wrap">Rp.1.800.000</td>
                      <td className="text-wrap">
                        <button className="btn btn-link" onClick={downloadPDF}>
                          Download PDF
                        </button>
                      </td>
                    </tr>
                    <tr
                      onClick={() => handlePageChange()}
                      style={{ cursor: "pointer" }}
                    >
                      <td>
                        <span>1</span>
                      </td>
                      <td>Juli 2025</td>
                      <td className="text-wrap">Rp.1.800.000</td>
                      <td className="text-wrap">
                        <button className="btn btn-link" onClick={downloadPDF}>
                          Download PDF
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default IndexPage;

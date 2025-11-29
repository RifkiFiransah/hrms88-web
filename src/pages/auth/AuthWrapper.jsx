// import React from 'react'
// import './page-auth.css'

// export const AuthWrapper = ({ children }) => {
//     return (
//         <div className="container-xxl" >
//             <div className="authentication-wrapper authentication-basic container-p-y">
//                 <div className="authentication-inner">
//                     <div className="card">
//                         <div className="card-body">
//                             <div className="app-brand justify-content-center mt-3">
//                                 <span className="app-brand-logo demo">
//                                     <img src="/assets/img/logos/delapanlogo.png" alt="sneat-logo" width={"300px"} />
//                                 </span>
//                             </div>
//                             {children}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// eslint-disable-next-line no-unused-vars
import React from 'react'
import './page-auth.css'

// eslint-disable-next-line no-unused-vars
export const AuthWrapper = ({ children }) => {
    return (
        <div className="auth-container">
            <div className="auth-background">
                <div className="auth-shape auth-shape-1"></div>
                <div className="auth-shape auth-shape-2"></div>
                <div className="auth-shape auth-shape-3"></div>
                
                {/* Logo Pattern Background */}
                <div className="auth-logo-pattern">
                    <div className="pattern-logo pattern-logo-1">
                        <img src="/assets/img/logos/delapanlogo.png" alt="pattern" />
                    </div>
                    <div className="pattern-logo pattern-logo-2">
                        <img src="/assets/img/logos/delapanlogo.png" alt="pattern" />
                    </div>
                    <div className="pattern-logo pattern-logo-3">
                        <img src="/assets/img/logos/delapanlogo.png" alt="pattern" />
                    </div>
                </div>
            </div>
            <div className="auth-content">
                <div className="auth-card">
                    <div className="auth-card-body">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}
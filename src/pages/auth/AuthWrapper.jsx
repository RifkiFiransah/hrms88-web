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
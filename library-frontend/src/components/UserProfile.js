import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';

const UserProfile = () => {
  const { t } = useTranslation();
  const { user: currentUser } = useAuth();

  if (!currentUser) {
    return <div className="text-center py-4">{t('common.loading')}...</div>;
  }

  // Support both roles (array) and role (string)
  const roles = currentUser.roles || (currentUser.role ? [currentUser.role] : []);

  const formatRoles = (roles) => {
    if (!roles || roles.length === 0) return t('user.noRoles');
    return roles.map(role => (
      <span key={role} className="badge bg-primary me-1 mb-1">
        {role}
      </span>
    ));
  };

  const getPermissionStatus = (hasPermission) => (
    <span className={hasPermission ? 'text-success' : 'text-muted'}>
      {hasPermission ? '✓' : '✗'}
    </span>
  );

  // Update permission checks to use the new roles array
  const hasLibrarianAccess = roles.includes('ADMIN') || roles.includes('LIBRARIAN') || roles.includes('ROLE_ADMIN') || roles.includes('ROLE_LIBRARIAN');
  const hasAdminAccess = roles.includes('ADMIN') || roles.includes('ROLE_ADMIN');

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">
                <i className="bi bi-person-circle me-2"></i>
                {t('user.profile_info')}
              </h4>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-4 text-center mb-4 mb-md-0">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto" 
                       style={{ width: '150px', height: '150px' }}>
                    <i className="bi bi-person" style={{ fontSize: '5rem', color: '#6c757d' }}></i>
                  </div>
                </div>
                <div className="col-md-8">
                  <div className="list-group list-group-flush">
                    <div className="list-group-item d-flex justify-content-between align-items-center">
                      <span className="fw-bold">{t('user.fullName')}:</span>
                      <span>{currentUser.fullName || 'N/A'}</span>
                    </div>
                    <div className="list-group-item d-flex justify-content-between align-items-center">
                      <span className="fw-bold">{t('user.email')}:</span>
                      <span>{currentUser.email || 'N/A'}</span>
                    </div>
                    <div className="list-group-item d-flex justify-content-between align-items-center">
                      <span className="fw-bold">{t('user.username')}:</span>
                      <span>{currentUser.username || 'N/A'}</span>
                    </div>
                    <div className="list-group-item">
                      <div className="d-flex justify-content-between align-items-start">
                        <span className="fw-bold">{t('user.roles')}:</span>
                        <div className="text-end">
                          {formatRoles(roles)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <hr className="my-4" />
              
              <h5 className="mb-3">
                <i className="bi bi-shield-lock me-2"></i>
                {t('user.permissions')}
              </h5>
              <div className="row">
                <div className="col-md-6">
                  <div className="list-group list-group-flush">
                    <div className="list-group-item d-flex justify-content-between align-items-center">
                      <span>{t('user.canViewBorrows')}</span>
                      {getPermissionStatus(hasLibrarianAccess)}
                    </div>
                    <div className="list-group-item d-flex justify-content-between align-items-center">
                      <span>{t('user.canManageBooks')}</span>
                      {getPermissionStatus(hasLibrarianAccess)}
                    </div>
                    <div className="list-group-item d-flex justify-content-between align-items-center">
                      <span>{t('user.canManageUsers')}</span>
                      {getPermissionStatus(hasAdminAccess)}
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mt-3 mt-md-0">
                  <div className="p-3 bg-light rounded">
                    <h6 className="text-muted">
                      <i className="bi bi-info-circle me-2"></i>
                      {t('user.permission_note')}
                    </h6>
                    <small className="text-muted">
                      {t('user.contact_admin')}
                    </small>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-footer text-muted small">
              <div className="d-flex justify-content-between">
                <span>
                  <i className="bi bi-calendar3 me-1"></i>
                  {t('user.joined')}: {new Date(currentUser.createdAt || Date.now()).toLocaleDateString('ar-EG')}
                </span>
                <span>
                  <i className="bi bi-clock-history me-1"></i>
                  {t('user.lastLogin')}: {currentUser.lastLogin ? new Date(currentUser.lastLogin).toLocaleString('ar-EG') : t('user.never')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

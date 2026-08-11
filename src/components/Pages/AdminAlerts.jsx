import React, { useState, useEffect } from 'react';
import { ShieldAlert, Monitor, Clock, User as UserIcon } from 'lucide-react';
import './AdminAlerts.css'; 

const AdminAlerts = ({ currentUser }) => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Sadece admin ise fetch et
    if (currentUser?.role !== 'admin') {
      setLoading(false);
      setError('Bu sayfayı görüntüleme yetkiniz yok.');
      return;
    }

    const fetchAlerts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/auth/alerts');
        const data = await response.json();
        
        if (data.success) {
          setAlerts(data.alerts);
        } else {
          setError(data.message || 'Uyarılar yüklenirken bir hata oluştu');
        }
      } catch (err) {
        setError('Sunucuya bağlanılamadı');
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, [currentUser]);

  if (loading) return <div className="admin-alerts-loading">Yükleniyor...</div>;
  
  if (error) return (
    <div className="admin-alerts-error">
      <ShieldAlert size={48} />
      <h2>Erişim Engellendi veya Hata</h2>
      <p>{error}</p>
    </div>
  );

  return (
    <div className="admin-alerts-container">
      <div className="admin-alerts-header">
        <ShieldAlert className="header-icon" size={32} />
        <h1>Yeni Cihaz Giriş Uyarıları</h1>
      </div>
      
      <p className="admin-alerts-desc">
        Sistemdeki kullanıcıların hesaplarına daha önce tanınmayan cihazlardan (farklı tarayıcı veya bilgisayar) yapılan girişler aşağıda listelenmektedir. Hesap paylaşımını buradan takip edebilirsiniz.
      </p>

      {alerts.length === 0 ? (
        <div className="no-alerts">
          <p>Şu an için yeni bir cihaz giriş uyarısı bulunmamaktadır.</p>
        </div>
      ) : (
        <div className="alerts-list">
          {alerts.map((alert) => (
            <div key={alert._id} className="alert-card">
              <div className="alert-user">
                <UserIcon size={20} />
                <span className="username">{alert.user?.username || 'Bilinmeyen Kullanıcı'}</span>
                <span className={`role-badge ${alert.user?.role}`}>{alert.user?.role}</span>
              </div>
              <div className="alert-details">
                <div className="detail-item">
                  <Monitor size={16} />
                  <span>{alert.deviceInfo}</span>
                </div>
                <div className="detail-item">
                  <span>IP: {alert.ipAddress}</span>
                </div>
                <div className="detail-item time">
                  <Clock size={16} />
                  <span>{new Date(alert.createdAt).toLocaleString('tr-TR')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminAlerts;

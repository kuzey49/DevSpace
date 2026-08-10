import React, { useState, useRef } from 'react';
import { UploadCloud, FileType } from 'lucide-react';
import { API_URL } from '../../config';

const ProjectSubmissionForm = ({ currentUser }) => {
  const [submissionType, setSubmissionType] = useState('web'); // 'web' or 'bot'
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [title, setTitle] = useState('');
  const [link, setLink] = useState('');
  const [description, setDescription] = useState('');
  const fileInputRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) return alert('Lütfen önce giriş yapın!');

    const projectData = {
      title,
      type: submissionType,
      link,
      description,
      price: 50, // Sabit fiyat şimdilik
      submittedBy: currentUser.id
    };

    try {
      const response = await fetch(`${API_URL}/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectData)
      });
      
      const data = await response.json();
      if (data.success) {
        setIsSubmitted(true);
        setTitle('');
        setLink('');
        setDescription('');
        setTimeout(() => setIsSubmitted(false), 4000);
      }
    } catch (err) {
      alert('Projeyi gönderirken bir hata oluştu.');
    }
  };

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className="main-panel">
      <div className="panel-header">
        <h2>PROJECT SUBMISSION PORTAL</h2>
        <p className="subtitle">SUBMIT YOUR WEB & BOT SOLUTIONS</p>
      </div>
      
      {isSubmitted && (
        <div style={{
          background: 'var(--status-approved)', 
          color: 'black', 
          padding: '1rem', 
          borderRadius: 'var(--border-radius-sm)',
          marginBottom: '1rem',
          fontWeight: '600'
        }}>
          ✅ Success: Your {submissionType === 'web' ? 'Website' : 'Bot'} has been submitted for review! You can view its status in "My Projects".
        </div>
      )}

      <div style={{display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem'}}>
        <button 
          type="button" 
          className={`submit-btn ${submissionType === 'web' ? 'glass' : ''}`} 
          style={{background: submissionType === 'web' ? 'var(--accent-purple)' : 'transparent', border: submissionType === 'web' ? 'none' : '1px solid var(--border-color)'}}
          onClick={() => setSubmissionType('web')}
        >
          Web Solution
        </button>
        <button 
          type="button" 
          className={`submit-btn ${submissionType === 'bot' ? 'glass' : ''}`}
          style={{background: submissionType === 'bot' ? 'var(--accent-purple)' : 'transparent', border: submissionType === 'bot' ? 'none' : '1px solid var(--border-color)'}}
          onClick={() => setSubmissionType('bot')}
        >
          Discord Bot
        </button>
      </div>

      <form className="submission-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Project Title</label>
          <input type="text" placeholder="Project Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        
        {submissionType === 'web' ? (
          <div className="form-group">
            <label>Website Link (URL)</label>
            <input type="url" placeholder="https://site.link (URL)" value={link} onChange={(e) => setLink(e.target.value)} required />
          </div>
        ) : (
          <div className="form-group">
            <label>Discord Bot Client ID</label>
            <input type="text" placeholder="Discord Bot Client ID" value={link} onChange={(e) => setLink(e.target.value)} required />
          </div>
        )}
        
        <div className="form-group">
          <label>Project Description (Detailed Contents)</label>
          <textarea rows="4" placeholder="Detailed project description..." value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
        </div>
        
        <div className="form-group">
          <label>Visuals/Screenshots</label>
          <p className="upload-hint">(Upload drag-and-drop area with a rocket and other visuals)</p>
          <input 
            type="file" 
            ref={fileInputRef} 
            style={{display: 'none'}} 
            multiple 
            accept="image/*"
            onChange={(e) => {
              if (e.target.files.length > 0) {
                alert(`${e.target.files.length} file(s) selected for test purposes.`);
              }
            }}
          />
          <div className="upload-area">
            <div className="upload-box" onClick={handleUploadClick} style={{cursor: 'pointer'}}>
              <FileType size={32} className="upload-icon" />
              <span>Click to Browse</span>
            </div>
            <div className="upload-box" onClick={handleUploadClick} style={{cursor: 'pointer'}}>
              <UploadCloud size={32} className="upload-icon" />
              <span>Upload from device</span>
            </div>
          </div>
        </div>
        
        <div className="form-actions">
          <button type="submit" className="submit-btn glass">
            SUBMIT {submissionType === 'web' ? 'WEBSITE' : 'BOT'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectSubmissionForm;

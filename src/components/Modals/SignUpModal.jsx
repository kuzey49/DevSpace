import React from 'react';
import { X, Cpu } from 'lucide-react';

const SignUpModal = ({ onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{padding: '2rem', display: 'flex', gap: '2rem'}}>
        <button className="close-btn" onClick={onClose}><X size={24} /></button>
        
        <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Cpu size={80} color="var(--text-muted)" />
        </div>
        
        <div style={{flex: 1}}>
          <h2 style={{marginBottom: '0.5rem'}}>SIGN UP</h2>
          <p style={{color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1.5rem'}}>Sign up for new commander!</p>
          
          <form>
            <div className="form-group">
              <input type="email" placeholder="Email Address" style={{background: 'var(--bg-dark)'}}/>
            </div>
            <div className="form-group">
              <input type="text" placeholder="Username" style={{background: 'var(--bg-dark)'}}/>
            </div>
            <div className="form-group">
              <input type="password" placeholder="Password" style={{background: 'var(--bg-dark)'}}/>
            </div>
            <button type="submit" className="submit-btn" style={{width: '100%'}}>SIGN UP</button>
            <div style={{marginTop: '1rem', textAlign: 'center', fontSize: '0.8rem'}}>
              <a href="#" style={{color: 'var(--text-muted)'}}>Forgot Task password?</a>
              <br/><br/>
              <a href="#" style={{color: 'var(--text-main)'}}>Already have an account? Log in</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUpModal;

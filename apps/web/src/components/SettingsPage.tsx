import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  Palette, 
  Shield, 
  Check, 
  Image as ImageIcon,
  MapPin, 
  Hotel, 
  Home, 
  ShieldCheck,
  Save,
  Globe,
  Settings
} from 'lucide-react';
import { useOrgProfile, useUpdateOrgProfile, useOrgBranding, useUpdateOrgBranding, useOrgSystemSettings, useUpdateOrgSystemSettings } from '../hooks/dashboard/useSettings';
import './SettingsPage.css';

type Tab = 'general' | 'branding' | 'mode' | 'system';

const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('general');
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // API hooks
  const { data: profileData } = useOrgProfile();
  const { data: brandingData } = useOrgBranding();
  const { data: systemData } = useOrgSystemSettings();
  const updateProfile = useUpdateOrgProfile();
  const updateBranding = useUpdateOrgBranding();
  const updateSystem = useUpdateOrgSystemSettings();

  // Form States (initialized from API, updated locally)
  const [orgName, setOrgName] = useState('');
  const [location, setLocation] = useState('');
  const [systemName, setSystemName] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#6366f1');
  const [selectedMode, setSelectedMode] = useState<'hotel' | 'estate' | 'security'>('security');
  
  // System Configuration Toggles
  const [requirePhone, setRequirePhone] = useState(true);
  const [enableNotes, setEnableNotes] = useState(true);
  const [ocrOptimization, setOcrOptimization] = useState(false);

  // Sync API data into form when loaded
  useEffect(() => {
    if (profileData) {
      setOrgName(profileData.name || '');
      setLocation(profileData.location || '');
      setSystemName(profileData.systemName || '');
    }
  }, [profileData]);

  useEffect(() => {
    if (brandingData) {
      setPrimaryColor(brandingData.primaryColor || '#6366f1');
    }
  }, [brandingData]);

  useEffect(() => {
    if (systemData) {
      setRequirePhone(systemData.requirePhone ?? true);
      setEnableNotes(systemData.enableNotes ?? true);
      setOcrOptimization(systemData.ocrOptimization ?? false);
      setSelectedMode(systemData.mode ?? 'security');
    }
  }, [systemData]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await Promise.all([
        updateProfile.mutateAsync({ name: orgName, location, systemName }),
        updateBranding.mutateAsync({ primaryColor }),
        updateSystem.mutateAsync({ requirePhone, enableNotes, ocrOptimization, mode: selectedMode }),
      ]);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to save settings:', err);
      alert('Failed to save settings. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'general', label: 'General', icon: <Building2 size={18} /> },
    { id: 'branding', label: 'Branding', icon: <Palette size={18} /> },
    { id: 'mode', label: 'System Mode', icon: <Shield size={18} /> },
    { id: 'system', label: 'System Settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="settings-page">
      <div className="settings-container">
        {/* Sidebar Tabs */}
        <aside className="settings-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id as Tab)}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div 
                  className="active-indicator"
                  layoutId="activeTab"
                />
              )}
            </button>
          ))}
        </aside>

        {/* Content Area */}
        <main className="settings-content-card">
          <AnimatePresence mode="wait">
            {activeTab === 'general' && (
              <motion.div 
                key="general"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="settings-section"
              >
                <div className="section-header">
                  <h2>General Information</h2>
                  <p>Update your organization's public profile and contact details.</p>
                </div>

                <div className="settings-form">
                  <div className="form-group">
                    <label>Organization Name</label>
                    <div className="input-wrapper">
                      <Building2 className="input-icon" />
                      <input 
                        type="text" 
                        value={orgName} 
                        onChange={(e) => setOrgName(e.target.value)} 
                        placeholder="e.g. VGuard Security"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Location / Branch</label>
                    <div className="input-wrapper">
                      <MapPin className="input-icon" />
                      <input 
                        type="text" 
                        value={location} 
                        onChange={(e) => setLocation(e.target.value)} 
                        placeholder="e.g. Lagos Office"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Timezone</label>
                    <div className="input-wrapper">
                      <Globe className="input-icon" />
                      <select className="settings-select">
                        <option>(GMT+01:00) West Central Africa</option>
                        <option>(GMT+00:00) Greenwich Mean Time</option>
                        <option>(GMT+08:00) Singapore Standard Time</option>
                      </select>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'branding' && (
              <motion.div 
                key="branding"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="settings-section"
              >
                <div className="section-header">
                  <h2>Branding & Identity</h2>
                  <p>Customize the look and feel of your dashboard and mobile app.</p>
                </div>

                <div className="settings-form">
                  <div className="form-group">
                    <label>System Display Name</label>
                    <div className="input-wrapper">
                      <ShieldCheck className="input-icon" />
                      <input 
                        type="text" 
                        value={systemName} 
                        onChange={(e) => setSystemName(e.target.value)} 
                        placeholder="e.g. VGuard"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group flex-1">
                      <label>Organization Logo</label>
                      <div className="logo-upload-box">
                        <div className="logo-preview-box">
                          <ImageIcon size={24} className="text-muted" />
                        </div>
                        <div className="upload-info">
                          <button className="btn-text-small">Replace Image</button>
                          <span>PNG, JPG up to 2MB</span>
                        </div>
                      </div>
                    </div>

                    <div className="form-group flex-1">
                      <label>Primary Brand Color</label>
                      <div className="color-picker-wrapper">
                        <input 
                          type="color" 
                          value={primaryColor} 
                          onChange={(e) => setPrimaryColor(e.target.value)} 
                        />
                        <span className="color-hex-text">{primaryColor.toUpperCase()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'mode' && (
              <motion.div 
                key="mode"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="settings-section"
              >
                <div className="section-header">
                  <h2>System Mode</h2>
                  <p>Select the environment that best describes your organization.</p>
                </div>

                <div className="mode-grid-settings">
                  {[
                    { id: 'hotel', icon: <Hotel size={24} />, title: 'Hotel / Resort', desc: 'Optimized for guest check-ins and valet services.' },
                    { id: 'estate', icon: <Home size={24} />, title: 'Gated Estate', desc: 'Focus on visitor management and resident safety.' },
                    { id: 'security', icon: <ShieldCheck size={24} />, title: 'High Security', desc: 'Standard security logging with strict identification.' },
                  ].map((mode) => (
                    <div 
                      key={mode.id}
                      className={`mode-card-mini ${selectedMode === mode.id ? 'selected' : ''}`}
                      onClick={() => setSelectedMode(mode.id as 'hotel' | 'estate' | 'security')}
                    >
                      <div className="mode-icon-circle">
                        {mode.icon}
                      </div>
                      <div className="mode-info-mini">
                        <h4>{mode.title}</h4>
                        <p>{mode.desc}</p>
                      </div>
                      {selectedMode === mode.id && <Check className="check-icon-mini" size={20} />}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
            {activeTab === 'system' && (
              <motion.div 
                key="system"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="settings-section"
              >
                <div className="section-header">
                  <h2>System Configuration</h2>
                  <p>Fine-tune how the capturing system behaves on mobile devices.</p>
                </div>
                <div className="settings-list">
                  <div className="setting-row">
                    <div className="setting-info">
                      <h4>Require Phone Number</h4>
                      <p>Staff must enter a phone number for every entry.</p>
                    </div>
                    <button 
                      className={`toggle-switch ${requirePhone ? 'active' : ''}`}
                      onClick={() => setRequirePhone(!requirePhone)}
                      aria-label="Toggle require phone number"
                    >
                      <span className="toggle-knob" />
                    </button>
                  </div>
                  <div className="setting-row">
                    <div className="setting-info">
                      <h4>Enable Entry Notes</h4>
                      <p>Allow staff to add custom notes to vehicle logs.</p>
                    </div>
                    <button 
                      className={`toggle-switch ${enableNotes ? 'active' : ''}`}
                      onClick={() => setEnableNotes(!enableNotes)}
                      aria-label="Toggle enable entry notes"
                    >
                      <span className="toggle-knob" />
                    </button>
                  </div>
                  <div className="setting-row">
                    <div className="setting-info">
                      <h4>OCR Optimization</h4>
                      <p>Enable high-accuracy mode for plate recognition (Uses more data).</p>
                    </div>
                    <button 
                      className={`toggle-switch ${ocrOptimization ? 'active' : ''}`}
                      onClick={() => setOcrOptimization(!ocrOptimization)}
                      aria-label="Toggle OCR optimization"
                    >
                      <span className="toggle-knob" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sticky Footer */}
          <div className="settings-footer">
            <AnimatePresence>
              {showSuccess && (
                <motion.div 
                  className="success-toast"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <Check size={16} />
                  <span>Changes saved successfully!</span>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="footer-btns">
              <button className="btn-text">Cancel</button>
              <button 
                className={`btn-primary ${saving ? 'loading' : ''}`} 
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <div className="spinner-mini" />
                ) : (
                  <>
                    <Save size={18} />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SettingsPage;

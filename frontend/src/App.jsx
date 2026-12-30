import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [currentUser, setCurrentUser] = useState('');

  const [view, setView] = useState('assets');

  const [assets, setAssets] = useState([]);
  const [assetName, setAssetName] = useState('');
  const [assetType, setAssetType] = useState('');
  const [owner, setOwner] = useState('');
  const [criticality, setCriticality] = useState('');
  const [editingAssetId, setEditingAssetId] = useState(null);

  const [risks, setRisks] = useState([]);
  const [riskTitle, setRiskTitle] = useState('');
  const [riskAsset, setRiskAsset] = useState('');
  const [likelihood, setLikelihood] = useState(1);
  const [impact, setImpact] = useState(1);
  const [editingRiskId, setEditingRiskId] = useState(null);

  const [compliance, setCompliance] = useState([]);
  const [controlName, setControlName] = useState('');
  const [framework, setFramework] = useState('ISO 27001');
  const [implemented, setImplemented] = useState('No');
  const [evidenceUploaded, setEvidenceUploaded] = useState('No');
  const [complianceOwner, setComplianceOwner] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('Pending');
  const [editingComplianceId, setEditingComplianceId] = useState(null);

  const [audits, setAudits] = useState([]);
  const [findingTitle, setFindingTitle] = useState('');
  const [relatedItem, setRelatedItem] = useState('');
  const [severity, setSeverity] = useState('Medium');
  const [assignedTo, setAssignedTo] = useState('');
  const [auditDueDate, setAuditDueDate] = useState('');
  const [auditStatus, setAuditStatus] = useState('Open');
  const [editingAuditId, setEditingAuditId] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setLoggedIn(true);
        setCurrentUser(data.username);
      } else {
        setLoginError(data.error || 'Login failed');
      }
    } catch (err) {
      setLoginError('Cannot connect to server');
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUsername('');
    setPassword('');
    setCurrentUser('');
  };

  const fetchAssets = async () => {
    const res = await fetch('http://localhost:5000/assets');
    setAssets(await res.json());
  };
  const fetchRisks = async () => {
    const res = await fetch('http://localhost:5000/risks');
    setRisks(await res.json());
  };
  const fetchCompliance = async () => {
    const res = await fetch('http://localhost:5000/compliance');
    setCompliance(await res.json());
  };
  const fetchAudits = async () => {
    const res = await fetch('http://localhost:5000/audits');
    setAudits(await res.json());
  };

  useEffect(() => {
    if (loggedIn) {
      fetchAssets();
      fetchRisks();
      fetchCompliance();
      fetchAudits();
    }
  }, [loggedIn]);

  const resetAssetForm = () => {
    setAssetName(''); setAssetType(''); setOwner(''); setCriticality(''); setEditingAssetId(null);
  };
  const handleAssetSubmit = async (e) => {
    e.preventDefault();
    const payload = { asset_name: assetName, asset_type: assetType, owner, criticality };
    if (editingAssetId) {
      await fetch(`http://localhost:5000/assets/${editingAssetId}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
    } else {
      await fetch('http://localhost:5000/assets', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
    }
    resetAssetForm();
    fetchAssets();
  };
  const handleAssetEdit = (asset) => {
    setEditingAssetId(asset.asset_id);
    setAssetName(asset.asset_name); setAssetType(asset.asset_type);
    setOwner(asset.owner); setCriticality(asset.criticality);
  };
  const handleAssetDelete = async (id) => {
    await fetch(`http://localhost:5000/assets/${id}`, { method: 'DELETE' });
    fetchAssets();
  };

  const resetRiskForm = () => {
    setRiskTitle(''); setRiskAsset(''); setLikelihood(1); setImpact(1); setEditingRiskId(null);
  };
  const handleRiskSubmit = async (e) => {
    e.preventDefault();
    const payload = { risk_title: riskTitle, asset_name: riskAsset, likelihood: Number(likelihood), impact: Number(impact) };
    if (editingRiskId) {
      await fetch(`http://localhost:5000/risks/${editingRiskId}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
    } else {
      await fetch('http://localhost:5000/risks', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
    }
    resetRiskForm();
    fetchRisks();
  };
  const handleRiskEdit = (risk) => {
    setEditingRiskId(risk.risk_id);
    setRiskTitle(risk.risk_title); setRiskAsset(risk.asset_name);
    setLikelihood(risk.likelihood); setImpact(risk.impact);
  };
  const handleRiskDelete = async (id) => {
    await fetch(`http://localhost:5000/risks/${id}`, { method: 'DELETE' });
    fetchRisks();
  };
  const getRiskColor = (score) => {
    if (score >= 15) return 'red';
    if (score >= 8) return 'orange';
    return 'green';
  };

  const resetComplianceForm = () => {
    setControlName(''); setFramework('ISO 27001'); setImplemented('No');
    setEvidenceUploaded('No'); setComplianceOwner(''); setDueDate('');
    setStatus('Pending'); setEditingComplianceId(null);
  };
  const handleComplianceSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      control_name: controlName, framework, implemented,
      evidence_uploaded: evidenceUploaded, owner: complianceOwner,
      due_date: dueDate, status,
    };
    if (editingComplianceId) {
      await fetch(`http://localhost:5000/compliance/${editingComplianceId}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
    } else {
      await fetch('http://localhost:5000/compliance', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
    }
    resetComplianceForm();
    fetchCompliance();
  };
  const handleComplianceEdit = (c) => {
    setEditingComplianceId(c.compliance_id);
    setControlName(c.control_name); setFramework(c.framework);
    setImplemented(c.implemented); setEvidenceUploaded(c.evidence_uploaded);
    setComplianceOwner(c.owner);
    setDueDate(c.due_date ? c.due_date.split('T')[0] : '');
    setStatus(c.status);
  };
  const handleComplianceDelete = async (id) => {
    await fetch(`http://localhost:5000/compliance/${id}`, { method: 'DELETE' });
    fetchCompliance();
  };

  const resetAuditForm = () => {
    setFindingTitle(''); setRelatedItem(''); setSeverity('Medium');
    setAssignedTo(''); setAuditDueDate(''); setAuditStatus('Open'); setEditingAuditId(null);
  };
  const handleAuditSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      finding_title: findingTitle, related_item: relatedItem, severity,
      assigned_to: assignedTo, due_date: auditDueDate, status: auditStatus,
    };
    if (editingAuditId) {
      await fetch(`http://localhost:5000/audits/${editingAuditId}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
    } else {
      await fetch('http://localhost:5000/audits', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
    }
    resetAuditForm();
    fetchAudits();
  };
  const handleAuditEdit = (a) => {
    setEditingAuditId(a.audit_id);
    setFindingTitle(a.finding_title); setRelatedItem(a.related_item);
    setSeverity(a.severity); setAssignedTo(a.assigned_to);
    setAuditDueDate(a.due_date ? a.due_date.split('T')[0] : '');
    setAuditStatus(a.status);
  };
  const handleAuditDelete = async (id) => {
    await fetch(`http://localhost:5000/audits/${id}`, { method: 'DELETE' });
    fetchAudits();
  };

  const openCount = audits.filter(a => a.status === 'Open').length;
  const closedCount = audits.filter(a => a.status === 'Closed').length;
  const overdueCount = audits.filter(a => a.status === 'Overdue').length;
  const compliancePercent = compliance.length > 0
    ? Math.round((compliance.filter(c => c.implemented === 'Yes').length / compliance.length) * 100)
    : 0;

  if (!loggedIn) {
    return (
      <div style={{ padding: '50px', fontFamily: 'Arial', maxWidth: '400px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '32px', whiteSpace: 'nowrap' , color: '#1a3c6e', fontWeight: 'bold', letterSpacing: '0.5px' }}>CyberRisk Pro</h1>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '10px' }}>
            <input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{ width: '100%', padding: '8px' }}
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '8px' }}
            />
          </div>
          <button type="submit" style={{ width: '100%', padding: '10px' }}>Login</button>
        </form>
        {loginError && <p style={{ color: 'red' }}>{loginError}</p>}
      </div>
    );
  }

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>CyberRisk Pro</h1>
        <div>
          <span style={{ marginRight: '10px' }}>Welcome, {currentUser}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setView('assets')}>Asset Inventory</button>
        <button onClick={() => setView('risks')}>Risk Register</button>
        <button onClick={() => setView('compliance')}>Compliance Tracker</button>
        <button onClick={() => setView('audits')}>Audit Dashboard</button>
      </div>

      {view === 'assets' && (
        <div>
          <h2>Asset Inventory</h2>
          <form onSubmit={handleAssetSubmit} style={{ marginBottom: '20px' }}>
            <input placeholder="Asset Name" value={assetName} onChange={(e) => setAssetName(e.target.value)} required />
            <input placeholder="Asset Type" value={assetType} onChange={(e) => setAssetType(e.target.value)} />
            <input placeholder="Owner" value={owner} onChange={(e) => setOwner(e.target.value)} />
            <input placeholder="Criticality" value={criticality} onChange={(e) => setCriticality(e.target.value)} />
            <button type="submit">{editingAssetId ? 'Update Asset' : 'Add Asset'}</button>
            {editingAssetId && <button type="button" onClick={resetAssetForm}>Cancel</button>}
          </form>
          <table border="1" cellPadding="10">
            <thead><tr><th>ID</th><th>Name</th><th>Type</th><th>Owner</th><th>Criticality</th><th>Actions</th></tr></thead>
            <tbody>
              {assets.map((a) => (
                <tr key={a.asset_id}>
                  <td>{a.asset_id}</td><td>{a.asset_name}</td><td>{a.asset_type}</td>
                  <td>{a.owner}</td><td>{a.criticality}</td>
                  <td>
                    <button onClick={() => handleAssetEdit(a)}>Edit</button>
                    <button onClick={() => handleAssetDelete(a.asset_id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {view === 'risks' && (
        <div>
          <h2>Risk Register</h2>
          <form onSubmit={handleRiskSubmit} style={{ marginBottom: '20px' }}>
            <input placeholder="Risk Title" value={riskTitle} onChange={(e) => setRiskTitle(e.target.value)} required />
            <input placeholder="Related Asset" value={riskAsset} onChange={(e) => setRiskAsset(e.target.value)} />
            <label> Likelihood:
              <select value={likelihood} onChange={(e) => setLikelihood(e.target.value)}>
                {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
            <label> Impact:
              <select value={impact} onChange={(e) => setImpact(e.target.value)}>
                {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
            <button type="submit">{editingRiskId ? 'Update Risk' : 'Add Risk'}</button>
            {editingRiskId && <button type="button" onClick={resetRiskForm}>Cancel</button>}
          </form>
          <table border="1" cellPadding="10">
            <thead><tr><th>ID</th><th>Risk Title</th><th>Asset</th><th>Likelihood</th><th>Impact</th><th>Risk Score</th><th>Actions</th></tr></thead>
            <tbody>
              {risks.map((r) => (
                <tr key={r.risk_id}>
                  <td>{r.risk_id}</td><td>{r.risk_title}</td><td>{r.asset_name}</td>
                  <td>{r.likelihood}</td><td>{r.impact}</td>
                  <td style={{ color: getRiskColor(r.risk_score), fontWeight: 'bold' }}>{r.risk_score}</td>
                  <td>
                    <button onClick={() => handleRiskEdit(r)}>Edit</button>
                    <button onClick={() => handleRiskDelete(r.risk_id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {view === 'compliance' && (
        <div>
          <h2>Compliance Tracker</h2>
          <form onSubmit={handleComplianceSubmit} style={{ marginBottom: '20px' }}>
            <input placeholder="Control Name" value={controlName} onChange={(e) => setControlName(e.target.value)} required />
            <select value={framework} onChange={(e) => setFramework(e.target.value)}>
              <option>ISO 27001</option>
              <option>NIST CSF</option>
              <option>CIS Controls</option>
            </select>
            <label> Implemented:
              <select value={implemented} onChange={(e) => setImplemented(e.target.value)}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </label>
            <label> Evidence Uploaded:
              <select value={evidenceUploaded} onChange={(e) => setEvidenceUploaded(e.target.value)}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </label>
            <input placeholder="Owner" value={complianceOwner} onChange={(e) => setComplianceOwner(e.target.value)} />
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
              <option>Overdue</option>
            </select>
            <button type="submit">{editingComplianceId ? 'Update' : 'Add Control'}</button>
            {editingComplianceId && <button type="button" onClick={resetComplianceForm}>Cancel</button>}
          </form>
          <table border="1" cellPadding="10">
            <thead>
              <tr><th>ID</th><th>Control</th><th>Framework</th><th>Implemented</th><th>Evidence</th><th>Owner</th><th>Due Date</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {compliance.map((c) => (
                <tr key={c.compliance_id}>
                  <td>{c.compliance_id}</td><td>{c.control_name}</td><td>{c.framework}</td>
                  <td>{c.implemented}</td><td>{c.evidence_uploaded}</td><td>{c.owner}</td>
                  <td>{c.due_date ? c.due_date.split('T')[0] : ''}</td><td>{c.status}</td>
                  <td>
                    <button onClick={() => handleComplianceEdit(c)}>Edit</button>
                    <button onClick={() => handleComplianceDelete(c.compliance_id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {view === 'audits' && (
        <div>
          <h2>Audit Dashboard</h2>

          <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
            <div style={{ border: '1px solid #ccc', padding: '15px', minWidth: '120px' }}>
              <strong>Open</strong><br />{openCount}
            </div>
            <div style={{ border: '1px solid #ccc', padding: '15px', minWidth: '120px' }}>
              <strong>Closed</strong><br />{closedCount}
            </div>
            <div style={{ border: '1px solid #ccc', padding: '15px', minWidth: '120px' }}>
              <strong>Overdue</strong><br />{overdueCount}
            </div>
            <div style={{ border: '1px solid #ccc', padding: '15px', minWidth: '160px' }}>
              <strong>Compliance %</strong><br />{compliancePercent}%
            </div>
          </div>

          <form onSubmit={handleAuditSubmit} style={{ marginBottom: '20px' }}>
            <input placeholder="Finding Title" value={findingTitle} onChange={(e) => setFindingTitle(e.target.value)} required />
            <input placeholder="Related Asset/Control" value={relatedItem} onChange={(e) => setRelatedItem(e.target.value)} />
            <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Critical</option>
            </select>
            <input placeholder="Assigned To" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} />
            <input type="date" value={auditDueDate} onChange={(e) => setAuditDueDate(e.target.value)} />
            <select value={auditStatus} onChange={(e) => setAuditStatus(e.target.value)}>
              <option>Open</option>
              <option>Closed</option>
              <option>Overdue</option>
            </select>
            <button type="submit">{editingAuditId ? 'Update Finding' : 'Add Finding'}</button>
            {editingAuditId && <button type="button" onClick={resetAuditForm}>Cancel</button>}
          </form>

          <table border="1" cellPadding="10">
            <thead>
              <tr><th>ID</th><th>Finding</th><th>Related Item</th><th>Severity</th><th>Assigned To</th><th>Due Date</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {audits.map((a) => (
                <tr key={a.audit_id}>
                  <td>{a.audit_id}</td><td>{a.finding_title}</td><td>{a.related_item}</td>
                  <td>{a.severity}</td><td>{a.assigned_to}</td>
                  <td>{a.due_date ? a.due_date.split('T')[0] : ''}</td><td>{a.status}</td>
                  <td>
                    <button onClick={() => handleAuditEdit(a)}>Edit</button>
                    <button onClick={() => handleAuditDelete(a.audit_id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;

import { useState, useEffect } from "react";

const COLORS = {
  primary: "#0D7377",
  primaryLight: "#14A3A8",
  primaryDark: "#095B5E",
  accent: "#E8C547",
  bg: "#F5F7FA",
  card: "#FFFFFF",
  text: "#1A2332",
  textMuted: "#6B7A8D",
  border: "#E2E8F0",
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
  info: "#3B82F6",
};

const initialPatients = [
  { id: 1, name: "María López", phone: "9876-5432", email: "maria@email.com", age: 34, lastVisit: "2026-04-15", balance: 0, notes: "Limpieza semestral", treatments: ["Limpieza dental", "Blanqueamiento"] },
  { id: 2, name: "Carlos Reyes", phone: "9812-3456", email: "carlos@email.com", age: 28, lastVisit: "2026-04-10", balance: 1500, notes: "Tratamiento de ortodoncia en progreso", treatments: ["Ortodoncia", "Extracción de cordales"] },
  { id: 3, name: "Ana Martínez", phone: "9834-7890", email: "ana@email.com", age: 45, lastVisit: "2026-03-20", balance: 800, notes: "Corona dental pendiente", treatments: ["Corona dental", "Endodoncia"] },
  { id: 4, name: "José Hernández", phone: "9856-1234", email: "jose@email.com", age: 52, lastVisit: "2026-04-22", balance: 0, notes: "Control periódico", treatments: ["Limpieza dental"] },
  { id: 5, name: "Laura Pineda", phone: "9823-4567", email: "laura@email.com", age: 19, lastVisit: "2026-04-25", balance: 3200, notes: "Brackets recién colocados", treatments: ["Ortodoncia"] },
];

const initialAppointments = [
  { id: 1, patientId: 1, patientName: "María López", date: "2026-04-28", time: "09:00", duration: 30, type: "Limpieza dental", status: "confirmed", color: COLORS.success },
  { id: 2, patientId: 5, patientName: "Laura Pineda", date: "2026-04-28", time: "10:00", duration: 45, type: "Control ortodoncia", status: "confirmed", color: COLORS.info },
  { id: 3, patientId: 2, patientName: "Carlos Reyes", date: "2026-04-28", time: "11:00", duration: 60, type: "Ajuste de brackets", status: "pending", color: COLORS.warning },
  { id: 4, patientId: 3, patientName: "Ana Martínez", date: "2026-04-28", time: "14:00", duration: 90, type: "Colocación de corona", status: "pending", color: COLORS.warning },
  { id: 5, patientId: 4, patientName: "José Hernández", date: "2026-04-29", time: "09:30", duration: 30, type: "Control periódico", status: "confirmed", color: COLORS.success },
  { id: 6, patientId: 1, patientName: "María López", date: "2026-04-29", time: "15:00", duration: 60, type: "Blanqueamiento", status: "pending", color: COLORS.warning },
];

const initialPayments = [
  { id: 1, patientId: 1, patientName: "María López", amount: 500, date: "2026-04-15", concept: "Limpieza dental", method: "Efectivo" },
  { id: 2, patientId: 2, patientName: "Carlos Reyes", amount: 2000, date: "2026-04-10", concept: "Abono ortodoncia", method: "Tarjeta" },
  { id: 3, patientId: 3, patientName: "Ana Martínez", amount: 1200, date: "2026-03-20", concept: "Endodoncia", method: "Transferencia" },
  { id: 4, patientId: 5, patientName: "Laura Pineda", amount: 3000, date: "2026-04-25", concept: "Colocación de brackets", method: "Tarjeta" },
  { id: 5, patientId: 4, patientName: "José Hernández", amount: 500, date: "2026-04-22", concept: "Limpieza dental", method: "Efectivo" },
];

// Icons as inline SVG components
const Icon = ({ type, size = 20, color = "currentColor" }) => {
  const icons = {
    dashboard: <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>,
    patients: <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>,
    calendar: <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/>,
    payments: <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>,
    search: <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>,
    add: <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>,
    tooth: <path d="M12 2C9.24 2 7 4.24 7 7c0 2.85 2.92 7.21 5 9.88 2.11-2.69 5-7 5-9.88 0-2.76-2.24-5-5-5zm0 7.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/>,
    check: <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>,
    close: <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>,
    clock: <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>,
    money: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.94s4.18 1.36 4.18 3.85c0 1.89-1.44 2.96-3.12 3.19z"/>,
    alert: <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>,
    edit: <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>,
    menu: <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      {icons[type] || icons.tooth}
    </svg>
  );
};

const StatusBadge = ({ status }) => {
  const config = {
    confirmed: { label: "Confirmada", bg: "#DCFCE7", color: "#166534" },
    pending: { label: "Pendiente", bg: "#FEF3C7", color: "#92400E" },
    completed: { label: "Completada", bg: "#DBEAFE", color: "#1E40AF" },
    cancelled: { label: "Cancelada", bg: "#FEE2E2", color: "#991B1B" },
  };
  const c = config[status] || config.pending;
  return (
    <span style={{ padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, background: c.bg, color: c.color, letterSpacing: 0.3 }}>
      {c.label}
    </span>
  );
};

// --- MODAL ---
const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.35)", backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 16, padding: 32, minWidth: 380, maxWidth: 520, width: "90%", boxShadow: "0 24px 60px rgba(0,0,0,0.18)", maxHeight: "85vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h3 style={{ margin: 0, fontSize: 20, color: COLORS.text, fontFamily: "'DM Serif Display', Georgia, serif" }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <Icon type="close" color={COLORS.textMuted} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

// --- INPUT ---
const Input = ({ label, ...props }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>{label}</label>
    <input {...props} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${COLORS.border}`, fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: "none", boxSizing: "border-box", transition: "border 0.2s", ...(props.style || {}) }}
      onFocus={e => e.target.style.borderColor = COLORS.primary}
      onBlur={e => e.target.style.borderColor = COLORS.border}
    />
  </div>
);

const Select = ({ label, options, ...props }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.textMuted, marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>{label}</label>
    <select {...props} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${COLORS.border}`, fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: "none", background: "#fff", boxSizing: "border-box" }}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

const Button = ({ children, variant = "primary", onClick, style: extraStyle, ...props }) => {
  const styles = {
    primary: { background: COLORS.primary, color: "#fff", border: "none" },
    secondary: { background: "transparent", color: COLORS.primary, border: `2px solid ${COLORS.primary}` },
    danger: { background: COLORS.danger, color: "#fff", border: "none" },
  };
  return (
    <button onClick={onClick} {...props} style={{
      padding: "10px 24px", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer",
      fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s", ...styles[variant], ...extraStyle
    }}>
      {children}
    </button>
  );
};

// --- DASHBOARD ---
const Dashboard = ({ patients, appointments, payments }) => {
  const todayAppts = appointments.filter(a => a.date === "2026-04-28");
  const totalRevenue = payments.reduce((s, p) => s + p.amount, 0);
  const pendingBalance = patients.reduce((s, p) => s + p.balance, 0);

  const stats = [
    { label: "Pacientes", value: patients.length, icon: "patients", color: COLORS.primary },
    { label: "Citas hoy", value: todayAppts.length, icon: "calendar", color: COLORS.info },
    { label: "Ingresos totales", value: `L ${totalRevenue.toLocaleString()}`, icon: "money", color: COLORS.success },
    { label: "Saldo pendiente", value: `L ${pendingBalance.toLocaleString()}`, icon: "alert", color: COLORS.warning },
  ];

  return (
    <div>
      <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 26, color: COLORS.text, margin: "0 0 8px" }}>Dashboard</h2>
      <p style={{ color: COLORS.textMuted, margin: "0 0 28px", fontSize: 15 }}>Resumen general de tu clínica dental</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 32 }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            background: COLORS.card, borderRadius: 14, padding: "22px 20px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)", borderLeft: `4px solid ${s.color}`,
            transition: "transform 0.2s", cursor: "default"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <Icon type={s.icon} size={22} color={s.color} />
              <span style={{ fontSize: 13, color: COLORS.textMuted, fontWeight: 600 }}>{s.label}</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: COLORS.text, fontFamily: "'DM Serif Display', Georgia, serif" }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
        {/* Today's appointments */}
        <div style={{ background: COLORS.card, borderRadius: 14, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
          <h3 style={{ margin: "0 0 18px", fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 18, color: COLORS.text }}>Citas de hoy</h3>
          {todayAppts.length === 0 ? (
            <p style={{ color: COLORS.textMuted, fontSize: 14 }}>No hay citas programadas para hoy</p>
          ) : (
            todayAppts.map(a => (
              <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                <div style={{ width: 4, height: 40, borderRadius: 4, background: a.color }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.text }}>{a.patientName}</div>
                  <div style={{ fontSize: 13, color: COLORS.textMuted }}>{a.type}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.text }}>{a.time}</div>
                  <StatusBadge status={a.status} />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Recent payments */}
        <div style={{ background: COLORS.card, borderRadius: 14, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
          <h3 style={{ margin: "0 0 18px", fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 18, color: COLORS.text }}>Pagos recientes</h3>
          {payments.slice(0, 4).map(p => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: `1px solid ${COLORS.border}` }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: `${COLORS.success}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon type="money" size={18} color={COLORS.success} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.text }}>{p.patientName}</div>
                <div style={{ fontSize: 13, color: COLORS.textMuted }}>{p.concept}</div>
              </div>
              <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.success }}>L {p.amount.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- PATIENTS ---
const Patients = ({ patients, setPatients }) => {
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", age: "", notes: "" });

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search)
  );

  const openNew = () => { setForm({ name: "", phone: "", email: "", age: "", notes: "" }); setSelectedPatient(null); setModalOpen(true); };
  const openEdit = (p) => { setForm({ name: p.name, phone: p.phone, email: p.email, age: p.age, notes: p.notes }); setSelectedPatient(p); setModalOpen(true); };

  const save = () => {
    if (!form.name || !form.phone) return;
    if (selectedPatient) {
      setPatients(patients.map(p => p.id === selectedPatient.id ? { ...p, ...form, age: Number(form.age) } : p));
    } else {
      setPatients([...patients, { id: Date.now(), ...form, age: Number(form.age), lastVisit: "—", balance: 0, treatments: [] }]);
    }
    setModalOpen(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 26, color: COLORS.text, margin: 0 }}>Pacientes</h2>
          <p style={{ color: COLORS.textMuted, margin: "4px 0 0", fontSize: 15 }}>{patients.length} pacientes registrados</p>
        </div>
        <Button onClick={openNew} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Icon type="add" size={18} color="#fff" /> Nuevo paciente
        </Button>
      </div>

      <div style={{ position: "relative", marginBottom: 20 }}>
        <Icon type="search" size={18} color={COLORS.textMuted} />
        <input
          placeholder="Buscar por nombre o teléfono..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{
            width: "100%", padding: "12px 14px 12px 40px", borderRadius: 12, border: `1.5px solid ${COLORS.border}`,
            fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: "none", boxSizing: "border-box", background: COLORS.card,
            position: "relative"
          }}
        />
      </div>

      <div style={{ background: COLORS.card, borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>
            <thead>
              <tr style={{ background: `${COLORS.primary}0A` }}>
                {["Nombre", "Teléfono", "Edad", "Última visita", "Saldo", "Acciones"].map(h => (
                  <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontWeight: 700, color: COLORS.textMuted, fontSize: 12, textTransform: "uppercase", letterSpacing: 0.8 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} style={{ borderBottom: `1px solid ${COLORS.border}`, transition: "background 0.15s", cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.background = `${COLORS.primary}06`}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <td style={{ padding: "14px 16px", fontWeight: 600, color: COLORS.text }}>{p.name}</td>
                  <td style={{ padding: "14px 16px", color: COLORS.textMuted }}>{p.phone}</td>
                  <td style={{ padding: "14px 16px", color: COLORS.textMuted }}>{p.age} años</td>
                  <td style={{ padding: "14px 16px", color: COLORS.textMuted }}>{p.lastVisit}</td>
                  <td style={{ padding: "14px 16px", fontWeight: 600, color: p.balance > 0 ? COLORS.warning : COLORS.success }}>
                    {p.balance > 0 ? `L ${p.balance.toLocaleString()}` : "Al día"}
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <button onClick={() => openEdit(p)} style={{ background: `${COLORS.primary}12`, border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: COLORS.primary, fontWeight: 600 }}>
                      <Icon type="edit" size={14} color={COLORS.primary} /> Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={selectedPatient ? "Editar paciente" : "Nuevo paciente"}>
        <Input label="Nombre completo" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Ej: María López" />
        <Input label="Teléfono" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Ej: 9876-5432" />
        <Input label="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Ej: maria@email.com" />
        <Input label="Edad" type="number" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} placeholder="Ej: 34" />
        <Input label="Notas" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Observaciones del paciente" />
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 8 }}>
          <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancelar</Button>
          <Button onClick={save}>{selectedPatient ? "Guardar cambios" : "Registrar paciente"}</Button>
        </div>
      </Modal>
    </div>
  );
};

// --- APPOINTMENTS ---
const Appointments = ({ appointments, setAppointments, patients }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ patientId: "", date: "2026-04-28", time: "09:00", duration: "30", type: "" });

  const grouped = {};
  appointments.forEach(a => { if (!grouped[a.date]) grouped[a.date] = []; grouped[a.date].push(a); });
  Object.keys(grouped).forEach(k => grouped[k].sort((a, b) => a.time.localeCompare(b.time)));

  const updateStatus = (id, status) => {
    const colors = { confirmed: COLORS.success, pending: COLORS.warning, completed: COLORS.info, cancelled: COLORS.danger };
    setAppointments(appointments.map(a => a.id === id ? { ...a, status, color: colors[status] } : a));
  };

  const addAppointment = () => {
    if (!form.patientId || !form.type) return;
    const patient = patients.find(p => p.id === Number(form.patientId));
    setAppointments([...appointments, {
      id: Date.now(), patientId: Number(form.patientId), patientName: patient?.name || "—",
      date: form.date, time: form.time, duration: Number(form.duration), type: form.type,
      status: "pending", color: COLORS.warning
    }]);
    setModalOpen(false);
  };

  const formatDate = (d) => {
    const days = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    const months = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    const dt = new Date(d + "T12:00:00");
    return `${days[dt.getDay()]}, ${dt.getDate()} de ${months[dt.getMonth()]}`;
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 26, color: COLORS.text, margin: 0 }}>Agenda</h2>
          <p style={{ color: COLORS.textMuted, margin: "4px 0 0", fontSize: 15 }}>{appointments.length} citas programadas</p>
        </div>
        <Button onClick={() => { setForm({ patientId: patients[0]?.id || "", date: "2026-04-28", time: "09:00", duration: "30", type: "" }); setModalOpen(true); }}
          style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Icon type="add" size={18} color="#fff" /> Nueva cita
        </Button>
      </div>

      {Object.entries(grouped).sort(([a], [b]) => a.localeCompare(b)).map(([date, appts]) => (
        <div key={date} style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.primary, marginBottom: 12, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 8 }}>
            <Icon type="calendar" size={18} color={COLORS.primary} />
            {formatDate(date)}
            {date === "2026-04-28" && <span style={{ fontSize: 11, background: COLORS.accent, color: COLORS.text, padding: "2px 10px", borderRadius: 12, fontWeight: 700, marginLeft: 4 }}>HOY</span>}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {appts.map(a => (
              <div key={a.id} style={{
                background: COLORS.card, borderRadius: 14, padding: "18px 20px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)", borderLeft: `4px solid ${a.color}`,
                display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap"
              }}>
                <div style={{ minWidth: 60 }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.text, fontFamily: "'DM Serif Display', Georgia, serif" }}>{a.time}</div>
                  <div style={{ fontSize: 12, color: COLORS.textMuted }}>{a.duration} min</div>
                </div>
                <div style={{ flex: 1, minWidth: 150 }}>
                  <div style={{ fontWeight: 600, fontSize: 15, color: COLORS.text }}>{a.patientName}</div>
                  <div style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 2 }}>{a.type}</div>
                </div>
                <StatusBadge status={a.status} />
                <div style={{ display: "flex", gap: 6 }}>
                  {a.status === "pending" && (
                    <button onClick={() => updateStatus(a.id, "confirmed")}
                      style={{ background: `${COLORS.success}15`, border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 12, color: COLORS.success, fontWeight: 600 }}>
                      Confirmar
                    </button>
                  )}
                  {(a.status === "confirmed" || a.status === "pending") && (
                    <button onClick={() => updateStatus(a.id, "completed")}
                      style={{ background: `${COLORS.info}15`, border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 12, color: COLORS.info, fontWeight: 600 }}>
                      Completar
                    </button>
                  )}
                  {a.status !== "cancelled" && a.status !== "completed" && (
                    <button onClick={() => updateStatus(a.id, "cancelled")}
                      style={{ background: `${COLORS.danger}15`, border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 12, color: COLORS.danger, fontWeight: 600 }}>
                      Cancelar
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nueva cita">
        <Select label="Paciente" value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })}
          options={patients.map(p => ({ value: p.id, label: p.name }))} />
        <Input label="Fecha" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
        <Input label="Hora" type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
        <Select label="Duración" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })}
          options={[{ value: "15", label: "15 min" }, { value: "30", label: "30 min" }, { value: "45", label: "45 min" }, { value: "60", label: "1 hora" }, { value: "90", label: "1.5 horas" }]} />
        <Input label="Tipo de tratamiento" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} placeholder="Ej: Limpieza dental" />
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 8 }}>
          <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancelar</Button>
          <Button onClick={addAppointment}>Agendar cita</Button>
        </div>
      </Modal>
    </div>
  );
};

// --- PAYMENTS ---
const Payments = ({ payments, setPayments, patients }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ patientId: "", amount: "", concept: "", method: "Efectivo" });

  const total = payments.reduce((s, p) => s + p.amount, 0);

  const addPayment = () => {
    if (!form.patientId || !form.amount || !form.concept) return;
    const patient = patients.find(p => p.id === Number(form.patientId));
    setPayments([{
      id: Date.now(), patientId: Number(form.patientId), patientName: patient?.name || "—",
      amount: Number(form.amount), date: "2026-04-28", concept: form.concept, method: form.method
    }, ...payments]);
    setModalOpen(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 26, color: COLORS.text, margin: 0 }}>Pagos</h2>
          <p style={{ color: COLORS.textMuted, margin: "4px 0 0", fontSize: 15 }}>Total recaudado: <strong style={{ color: COLORS.success }}>L {total.toLocaleString()}</strong></p>
        </div>
        <Button onClick={() => { setForm({ patientId: patients[0]?.id || "", amount: "", concept: "", method: "Efectivo" }); setModalOpen(true); }}
          style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Icon type="add" size={18} color="#fff" /> Registrar pago
        </Button>
      </div>

      <div style={{ background: COLORS.card, borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>
            <thead>
              <tr style={{ background: `${COLORS.primary}0A` }}>
                {["Fecha", "Paciente", "Concepto", "Método", "Monto"].map(h => (
                  <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontWeight: 700, color: COLORS.textMuted, fontSize: 12, textTransform: "uppercase", letterSpacing: 0.8 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {payments.map(p => (
                <tr key={p.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                  <td style={{ padding: "14px 16px", color: COLORS.textMuted }}>{p.date}</td>
                  <td style={{ padding: "14px 16px", fontWeight: 600, color: COLORS.text }}>{p.patientName}</td>
                  <td style={{ padding: "14px 16px", color: COLORS.textMuted }}>{p.concept}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ padding: "3px 10px", borderRadius: 8, fontSize: 12, fontWeight: 600,
                      background: p.method === "Efectivo" ? "#DCFCE7" : p.method === "Tarjeta" ? "#DBEAFE" : "#F3E8FF",
                      color: p.method === "Efectivo" ? "#166534" : p.method === "Tarjeta" ? "#1E40AF" : "#6B21A8"
                    }}>{p.method}</span>
                  </td>
                  <td style={{ padding: "14px 16px", fontWeight: 700, color: COLORS.success, fontSize: 15 }}>L {p.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Registrar pago">
        <Select label="Paciente" value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })}
          options={patients.map(p => ({ value: p.id, label: p.name }))} />
        <Input label="Monto (L)" type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="Ej: 1500" />
        <Input label="Concepto" value={form.concept} onChange={e => setForm({ ...form, concept: e.target.value })} placeholder="Ej: Limpieza dental" />
        <Select label="Método de pago" value={form.method} onChange={e => setForm({ ...form, method: e.target.value })}
          options={[{ value: "Efectivo", label: "Efectivo" }, { value: "Tarjeta", label: "Tarjeta" }, { value: "Transferencia", label: "Transferencia" }]} />
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 8 }}>
          <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancelar</Button>
          <Button onClick={addPayment}>Registrar pago</Button>
        </div>
      </Modal>
    </div>
  );
};

// --- MAIN APP ---
export default function DentalClinicApp() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [patients, setPatients] = useState(initialPatients);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [payments, setPayments] = useState(initialPayments);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "dashboard" },
    { id: "patients", label: "Pacientes", icon: "patients" },
    { id: "appointments", label: "Agenda", icon: "calendar" },
    { id: "payments", label: "Pagos", icon: "payments" },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: COLORS.bg, minHeight: "100vh", display: "flex" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet" />

      {/* Sidebar */}
      <div style={{
        width: sidebarOpen ? 240 : 0, minHeight: "100vh", background: COLORS.text,
        transition: "width 0.3s", overflow: "hidden", flexShrink: 0,
        display: "flex", flexDirection: "column"
      }}>
        <div style={{ padding: "28px 24px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: COLORS.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 18 }}>🦷</span>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, color: "#fff", fontFamily: "'DM Serif Display', Georgia, serif" }}>DentalPro</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>Sistema de gestión</div>
            </div>
          </div>
        </div>

        <nav style={{ padding: "16px 12px", flex: 1 }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)}
              style={{
                display: "flex", alignItems: "center", gap: 12, width: "100%",
                padding: "12px 14px", border: "none", borderRadius: 10, cursor: "pointer",
                marginBottom: 4, fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s",
                background: activeTab === item.id ? `${COLORS.primary}` : "transparent",
                color: activeTab === item.id ? "#fff" : "rgba(255,255,255,0.5)",
              }}>
              <Icon type={item.icon} size={20} color={activeTab === item.id ? "#fff" : "rgba(255,255,255,0.5)"} />
              {item.label}
            </button>
          ))}
        </nav>

        <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: COLORS.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#fff" }}>DR</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Dr. Rodríguez</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Odontólogo</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Topbar */}
        <div style={{ background: COLORS.card, padding: "14px 28px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 16 }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <Icon type="menu" size={22} color={COLORS.textMuted} />
          </button>
          <div style={{ flex: 1 }} />
          <div style={{ fontSize: 13, color: COLORS.textMuted, fontWeight: 500 }}>
            Martes, 28 de abril 2026
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: "28px", overflowY: "auto" }}>
          {activeTab === "dashboard" && <Dashboard patients={patients} appointments={appointments} payments={payments} />}
          {activeTab === "patients" && <Patients patients={patients} setPatients={setPatients} />}
          {activeTab === "appointments" && <Appointments appointments={appointments} setAppointments={setAppointments} patients={patients} />}
          {activeTab === "payments" && <Payments payments={payments} setPayments={setPayments} patients={patients} />}
        </div>
      </div>
    </div>
  );
}

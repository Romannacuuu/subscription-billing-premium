import { useState, useEffect, useCallback } from 'react';
import { api, User, Plan, Subscription, Metrics } from './api';

type Step = 'register' | 'subscribe' | 'pay' | 'done';

export default function App() {
  const [step, setStep] = useState<Step>('register');
  const [plans, setPlans] = useState<Plan[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string>('premium');
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [logs, setLogs] = useState<string[]>([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notifPref, setNotifPref] = useState('email');

  const addLog = useCallback((msg: string) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  }, []);

  useEffect(() => {
    api.getPlans().then(setPlans).catch(console.error);
  }, []);

  const refreshMetrics = async () => {
    const m = await api.getMetrics();
    setMetrics(m);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const u = await api.registerUser({ name, email, notificationPreference: notifPref });
      setUser(u);
      setStep('subscribe');
      addLog(`Usuario registrado: ${u.name} (${u.id.slice(0, 8)}...)`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async () => {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const sub = await api.subscribe({ userId: user.id, planType: selectedPlan });
      setSubscription(sub);
      setStep('pay');
      addLog(`Suscripción creada: ${sub.planType} [${sub.status}]`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handlePay = async () => {
    if (!user || !subscription) return;
    const plan = plans.find((p) => p.type === selectedPlan);
    if (!plan) return;

    setLoading(true);
    setError('');
    try {
      addLog('Procesando pago... (disparando Observers)');
      const result = await api.pay({
        userId: user.id,
        subscriptionId: subscription.id,
        planType: selectedPlan,
        amount: plan.price,
      });

      if (result.success) {
        addLog(`Pago exitoso: ${result.transactionId.slice(0, 8)}... ($${result.amount})`);
        addLog('Observers: Factura generada, notificación enviada, accesos activados');
        setUser({ ...user, isPremium: selectedPlan !== 'free' });
        setSubscription({ ...subscription, status: 'active' });
        setStep('done');
        await refreshMetrics();
      } else {
        setError(result.message);
        addLog(`Pago fallido: ${result.message}`);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const steps: { key: Step; label: string }[] = [
    { key: 'register', label: '1. Registro' },
    { key: 'subscribe', label: '2. Plan' },
    { key: 'pay', label: '3. Pago' },
    { key: 'done', label: '4. Listo' },
  ];

  const stepOrder: Step[] = ['register', 'subscribe', 'pay', 'done'];
  const currentIdx = stepOrder.indexOf(step);

  return (
    <div className="app">
      <header>
        <h1>Subscription Billing Premium</h1>
        <p>Sistema de gestión de suscripciones con patrones SOLID</p>
      </header>

      <div className="steps">
        {steps.map((s, i) => (
          <span
            key={s.key}
            className={`step-badge ${i === currentIdx ? 'active' : ''} ${i < currentIdx ? 'done' : ''}`}
          >
            {s.label}
          </span>
        ))}
      </div>

      {user && (
        <div className="user-info">
          <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
          <div>
            <strong>{user.name}</strong> — {user.email}
            {user.isPremium && <span className="premium-badge" style={{ marginLeft: 8 }}>PREMIUM</span>}
          </div>
        </div>
      )}

      <div className="grid">
        {step === 'register' && (
          <div className="card">
            <h2><span>1</span> Registro de Usuario</h2>
            <form onSubmit={handleRegister}>
              <div className="form-group">
                <label>Nombre</label>
                <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Ana García" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="ana@example.com" />
              </div>
              <div className="form-group">
                <label>Canal de notificación</label>
                <select value={notifPref} onChange={(e) => setNotifPref(e.target.value)}>
                  <option value="email">Email</option>
                  <option value="sms">SMS</option>
                  <option value="push">Push</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Registrando...' : 'Registrarse'}
              </button>
            </form>
            {error && <div className="alert alert-error">{error}</div>}
          </div>
        )}

        {(step === 'subscribe' || step === 'pay' || step === 'done') && (
          <div className="card">
            <h2><span>2</span> Elegir Plan</h2>
            <div className="plans-grid">
              {plans.map((p) => (
                <div
                  key={p.type}
                  className={`plan-card ${selectedPlan === p.type ? 'selected' : ''}`}
                  onClick={() => step !== 'done' && setSelectedPlan(p.type)}
                >
                  <h3>{p.name}</h3>
                  <div className="price">${p.price}<small>/mes</small></div>
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {step === 'subscribe' && (
              <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={handleSubscribe} disabled={loading}>
                {loading ? 'Suscribiendo...' : 'Suscribirse al plan'}
              </button>
            )}
            {error && <div className="alert alert-error">{error}</div>}
          </div>
        )}

        {step === 'pay' && subscription && (
          <div className="card">
            <h2><span>3</span> Procesar Pago</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Al confirmar, se disparan los Observers: factura, notificación y acceso premium.
            </p>
            <p style={{ marginBottom: '1rem' }}>
              Monto: <strong style={{ color: 'var(--accent-light)' }}>
                ${plans.find((p) => p.type === selectedPlan)?.price ?? 0}
              </strong>
            </p>
            <button className="btn btn-success" onClick={handlePay} disabled={loading}>
              {loading ? 'Procesando...' : 'Pagar ahora'}
            </button>
            {error && <div className="alert alert-error">{error}</div>}
          </div>
        )}

        {step === 'done' && (
          <div className="card">
            <h2><span>✓</span> ¡Suscripción activa!</h2>
            <div className="alert alert-success">
              Pago procesado. Factura generada, notificación enviada y accesos premium activados.
            </div>
            {subscription && (
              <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Suscripción: {subscription.id.slice(0, 8)}... | Estado: {subscription.status}
              </p>
            )}
          </div>
        )}

        <div className="card full-width">
          <h2>Log del sistema</h2>
          <div className="log-panel">
            {logs.length === 0 ? (
              <div className="log-entry">Esperando acciones...</div>
            ) : (
              logs.map((log, i) => (
                <div key={i} className="log-entry">{log}</div>
              ))
            )}
          </div>
        </div>
      </div>

      {metrics && (
        <div className="metrics-bar">
          <div className="metric">
            <div className="value">${metrics.totalRevenue.toFixed(2)}</div>
            <div className="label">Ingresos totales</div>
          </div>
          <div className="metric">
            <div className="value">{metrics.paymentCount}</div>
            <div className="label">Pagos procesados</div>
          </div>
          <div className="metric">
            <div className="value">{metrics.activeSubscriptions}</div>
            <div className="label">Suscripciones activas</div>
          </div>
        </div>
      )}
    </div>
  );
}

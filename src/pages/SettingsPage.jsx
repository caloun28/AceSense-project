import React from 'react';
import { Sun, Moon, LogOut } from 'lucide-react';

export default function SettingsPage({
    racketProfile,
    setRacketProfile,
    batteryLevel,
    totalStrokesCount,
    theme,
    setTheme,
    user,
    onSignOut
}) {
    return (
        <div className="dashboard-top-grid">
            <section className="card settings-card">
                <span className="card-title">PROFIL RAKETY</span>
                <div className="form-group">
                    <label>Značka rakety</label>
                    <input
                        type="text"
                        value={racketProfile.brand}
                        onChange={(e) => setRacketProfile({ ...racketProfile, brand: e.target.value })}
                    />
                </div>
                <div className="form-group">
                    <label>Model</label>
                    <input
                        type="text"
                        value={racketProfile.model}
                        onChange={(e) => setRacketProfile({ ...racketProfile, model: e.target.value })}
                    />
                </div>
                <div className="form-group">
                    <label>Dominantní ruka</label>
                    <div className="filter-group">
                        {['Pravák', 'Levák'].map((h) => (
                            <button
                                key={h}
                                type="button"
                                className={`filter-pill ${racketProfile.hand === h ? 'active' : ''}`}
                                onClick={() => setRacketProfile({ ...racketProfile, hand: h })}
                            >
                                {h}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="card settings-card">
                <span className="card-title">VZHLED APLIKACE</span>
                <div className="form-group">
                    <label>Barevný režim</label>
                    <div className="filter-group">
                        <button
                            type="button"
                            className={`filter-pill theme-pill ${theme === 'light' ? 'active' : ''}`}
                            onClick={() => setTheme('light')}
                        >
                            <Sun size={15} /> Světlý režim
                        </button>
                        <button
                            type="button"
                            className={`filter-pill theme-pill ${theme === 'dark' ? 'active' : ''}`}
                            onClick={() => setTheme('dark')}
                        >
                            <Moon size={15} /> Tmavý režim
                        </button>
                    </div>
                </div>

                <span className="card-title" style={{ marginTop: 8 }}>HARDWARE & BLUETOOTH</span>
                <div className="settings-info-row">
                    <span>Zařízení</span>
                    <strong>AceSense-Projekt (XIAO nRF52840)</strong>
                </div>
                <div className="settings-info-row">
                    <span>Stav baterie</span>
                    <strong>{batteryLevel !== null ? `${batteryLevel} %` : 'Nepřipojeno'}</strong>
                </div>
                <div className="settings-info-row">
                    <span>Uložených úderů v DB</span>
                    <strong>{totalStrokesCount}</strong>
                </div>

                {user && (
                    <>
                        <span className="card-title" style={{ marginTop: 8 }}>ÚČET</span>
                        <div className="settings-info-row">
                            <span>Přihlášený e-mail</span>
                            <strong>{user.email}</strong>
                        </div>
                        <button
                            type="button"
                            className="btn-toggle disconnect"
                            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 4 }}
                            onClick={onSignOut}
                        >
                            <LogOut size={16} /> Odhlásit se
                        </button>
                    </>
                )}
            </section>
        </div>
    );
}

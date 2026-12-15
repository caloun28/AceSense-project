import React from 'react';
import { Activity, Bluetooth, ShieldCheck, Zap, ArrowRight, Check } from 'lucide-react';

export default function LandingPage({ onOpenLogin, onOpenSignup }) {
    return (
        <div className="landing-wrapper">
            {/* Horní navigace */}
            <header className="landing-nav">
                <div className="landing-container landing-nav-inner">
                    <div className="landing-brand">
                        <span className="brand-dot" />
                        <span>ACE<span className="text-clay">SENSE</span></span>
                    </div>

                    <nav className="landing-links">
                        <a href="#jak-to-funguje">Jak to funguje</a>
                        <a href="#funkce">Analýza úderů</a>
                        <a href="#cenik">Tarify</a>
                    </nav>

                    <div className="landing-nav-actions">
                        <button className="btn-ghost" onClick={onOpenLogin}>
                            Přihlásit se
                        </button>
                        <button className="btn-clay-pill" onClick={onOpenSignup}>
                            Začít trénovat
                        </button>
                    </div>
                </div>
            </header>

            {/* Tmavá Hero sekce ve stylu RunnerPro */}
            <section className="landing-hero">
                <div className="landing-container landing-hero-grid">
                    <div className="landing-hero-left">
                        <div className="hero-pill">
                            <span className="pulse-dot" />
                            CHYTRÝ TELEMETRICKÝ SENZOR NA TENISOVOU RAKETU
                        </div>

                        <h1 className="hero-title">
                            Posuň svou hru na kurtu bez{' '}
                            <span className="hero-gradient-text">zbytečného hádání.</span>
                        </h1>

                        <p className="hero-subtitle">
                            Připoj senzor přes Web Bluetooth přímo v prohlížeči. Sleduj rychlost švihu,
                            rozpoznání topspinu i slicu a kompletní historii každé výměny v reálném čase.
                        </p>

                        <div className="hero-cta-group">
                            <button className="btn-clay-pill btn-lg" onClick={onOpenSignup}>
                                Vytvořit účet zdarma <ArrowRight size={18} />
                            </button>
                            <a href="#jak-to-funguje" className="btn-outline-pill btn-lg">
                                Jak to funguje
                            </a>
                        </div>

                        <div className="hero-metrics">
                            <div>
                                <div className="hero-metric-val">416 Hz</div>
                                <div className="hero-metric-label">Vzorkování IMU</div>
                            </div>
                            <div>
                                <div className="hero-metric-val text-clay">Web BLE</div>
                                <div className="hero-metric-label">Bez instalace aplikace</div>
                            </div>
                            <div>
                                <div className="hero-metric-val">FH / BH</div>
                                <div className="hero-metric-label">Topspin, Slice &amp; Volej</div>
                            </div>
                        </div>
                    </div>

                    {/* Pravá karta – živá ukázka úderu */}
                    <div className="landing-hero-right">
                        <div className="hero-preview-card">
                            <div className="preview-card-top">
                                <span className="preview-label">ŽIVÁ TELEMETRIE • KURT #1</span>
                                <span className="preview-badge">PŘIPOJENO</span>
                            </div>

                            <div className="preview-stroke-box">
                                <div>
                                    <div className="preview-stroke-side">Forhend Topspin</div>
                                    <div className="preview-stroke-meta">Výměna #14 • Právě teď</div>
                                </div>
                                <div className="preview-stroke-speed">
                                    84 <span>km/h</span>
                                </div>
                            </div>

                            <div className="preview-mini-grid">
                                <div className="preview-mini-stat">
                                    <span>Dnes úderů</span>
                                    <strong>142</strong>
                                </div>
                                <div className="preview-mini-stat">
                                    <span>Max. rychlost</span>
                                    <strong className="text-clay">96 km/h</strong>
                                </div>
                                <div className="preview-mini-stat">
                                    <span>Baterie</span>
                                    <strong>88 %</strong>
                                </div>
                            </div>

                            <div className="preview-packet">
                                <span>BLE PAKET: 142|FH-T 84 14|18ms</span>
                                <span className="preview-ack">ACK OK</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Jak to funguje */}
            <section id="jak-to-funguje" className="landing-section">
                <div className="landing-container">
                    <div className="section-head">
                        <span className="section-kicker">JEDNODUCHÝ SYSTÉM</span>
                        <h2>Od nasazení na raketu po analýzu za 10 sekund</h2>
                        <p>Žádné složité párování v systému telefonu. Vše běží přímo přes prohlížeč a ukládá se do cloudu.</p>
                    </div>

                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-num">1</div>
                            <h3>Nasadíš AceSense na raketu</h3>
                            <p>Lehký modul s XIAO nRF52840 probudíš plynulou otočkou rakety o 360° – v tašce šetří baterii v hlubokém spánku.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-num">2</div>
                            <h3>Klikneš na „Připojit“</h3>
                            <p>Web Bluetooth se okamžitě spojí se senzorem a synchronizuje i údery uložené v kruhové paměti během hry.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-num">3</div>
                            <h3>Analyzuješ svůj trénink</h3>
                            <p>Po tréninku vidíš rozpad na jednotlivé výměny, poměr forhendu k bekhendu i rychlostní progres.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ceník Free vs PRO */}
            <section id="cenik" className="landing-section landing-section-alt">
                <div className="landing-container pricing-container">
                    <div className="section-head">
                        <span className="section-kicker">ČLENSTVÍ</span>
                        <h2>Vyber si svůj tréninkový režim</h2>
                    </div>

                    <div className="pricing-grid">
                        <div className="price-card">
                            <div>
                                <h3>Základní účet</h3>
                                <p className="price-desc">Pro běžné měření na kurtu</p>
                                <div className="price-amount">0 Kč <span>/ navždy</span></div>
                                <ul className="price-list">
                                    <li><Check size={16} /> Živý přenos úderů přes Web Bluetooth</li>
                                    <li><Check size={16} /> Rozpoznání FH/BH, Topspin, Slice a Volej</li>
                                    <li><Check size={16} /> Historie tréninků za posledních 7 dní</li>
                                </ul>
                            </div>
                            <button className="btn-outline-dark" onClick={onOpenSignup}>
                                Registrovat zdarma
                            </button>
                        </div>

                        <div className="price-card price-card-pro">
                            <span className="pro-ribbon">NEJOBLÍBENĚJŠÍ</span>
                            <div>
                                <h3>AceSense PRO</h3>
                                <p className="price-desc">Kompletní analytika pro závodní hráče</p>
                                <div className="price-amount">149 Kč <span>/ měsíc</span></div>
                                <ul className="price-list">
                                    <li><Check size={16} /> Neomezený archiv všech tréninků a zápasů</li>
                                    <li><Check size={16} /> Analýza poklesu rychlosti v dlouhých výměnách</li>
                                    <li><Check size={16} /> Sdílení tréninkového reportu pro trenéra</li>
                                </ul>
                            </div>
                            <button className="btn-clay-pill w-full" onClick={onOpenSignup}>
                                Vyzkoušet AceSense PRO
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
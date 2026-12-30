import React from 'react';
import { ArrowRight, Zap, Target, TrendingUp, Smartphone } from 'lucide-react';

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
                        <a href="#co-zjistis">Co zjistíš</a>
                        <a href="#jak-to-funguje">Jak to funguje</a>
                    </nav>

                    <div className="landing-nav-actions">
                        <button className="btn-ghost" onClick={onOpenLogin}>
                            Přihlásit se
                        </button>
                        <button className="btn-clay-pill" onClick={onOpenSignup}>
                            Začít zdarma
                        </button>
                    </div>
                </div>
            </header>

            {/* Hero sekce */}
            <section className="landing-hero">
                <div className="landing-container landing-hero-grid">
                    <div className="landing-hero-left">
                        <div className="hero-pill">
                            <span className="pulse-dot" />
                            CHYTRÝ TRÉNINKOVÝ PARŤÁK NA TVOU RAKETU
                        </div>

                        <h1 className="hero-title">
                            Konečně víš, jak doopravdy hraješ.{' '}
                            <span className="hero-gradient-text">Úder po úderu.</span>
                        </h1>

                        <p className="hero-subtitle">
                            Nasaď lehký senzor na raketu, vezmi si telefon na lavičku a soustřeď se jen na míček.
                            AceSense za tebe změří sílu švihu, přesnost zásahu i průběh každé výměny.
                        </p>

                        <div className="hero-cta-group">
                            <button className="btn-clay-pill btn-lg" onClick={onOpenSignup}>
                                Vyzkoušet zdarma <ArrowRight size={18} />
                            </button>
                            <a href="#co-zjistis" className="btn-outline-pill btn-lg">
                                Co všechno uvidíš
                            </a>
                        </div>

                        <div className="hero-metrics">
                            <div>
                                <div className="hero-metric-val">100 %</div>
                                <div className="hero-metric-label">Zdarma v prohlížeči</div>
                            </div>
                            <div>
                                <div className="hero-metric-val text-clay">0 aplikací</div>
                                <div className="hero-metric-label">Nic nestahuješ</div>
                            </div>
                            <div>
                                <div className="hero-metric-val">3 vteřiny</div>
                                <div className="hero-metric-label">Rychlé připojení</div>
                            </div>
                        </div>
                    </div>

                    {/* Pravá karta – lidská ukázka tréninku */}
                    <div className="landing-hero-right">
                        <div className="hero-preview-card">
                            <div className="preview-card-top">
                                <span className="preview-label">DNES NA KURTU</span>
                                <span className="preview-badge">ŽIVĚ</span>
                            </div>

                            <div className="preview-stroke-box">
                                <div>
                                    <div className="preview-stroke-side">Forhend Topspin</div>
                                    <div className="preview-stroke-meta">Trefeno čistě středem • Právě teď</div>
                                </div>
                                <div className="preview-stroke-speed">
                                    84 <span>km/h</span>
                                </div>
                            </div>

                            <div className="preview-mini-grid">
                                <div className="preview-mini-stat">
                                    <span>Odehráno</span>
                                    <strong>142 úderů</strong>
                                </div>
                                <div className="preview-mini-stat">
                                    <span>Nejtvrdší rána</span>
                                    <strong className="text-clay">96 km/h</strong>
                                </div>
                                <div className="preview-mini-stat">
                                    <span>Čistý zásah</span>
                                    <strong>89 %</strong>
                                </div>
                            </div>

                            <div className="preview-footer-note">
                                Každý trénink se ti automaticky uloží do vlastního profilu.
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Co o své hře konečně zjistíš */}
            <section id="co-zjistis" className="landing-section">
                <div className="landing-container">
                    <div className="section-head">
                        <span className="section-kicker">TVOJE HRA V ČÍSLECH</span>
                        <h2>Odpovědi na otázky, které si na kurtu klade každý</h2>
                        <p>Bez složitých grafů a zbytečné teorie. Na první pohled vidíš, co ti jde a kde máš rezervy.</p>
                    </div>

                    <div className="benefits-grid">
                        <div className="benefit-card">
                            <div className="benefit-icon"><Zap size={22} /></div>
                            <h3>Jak rychle doopravdy šviháš?</h3>
                            <p>Zjisti, jestli tvůj forhend jen „působí“ rychle, nebo v něm máš skutečnou ránu – a porovnej ho se svým bekhendem.</p>
                        </div>

                        <div className="benefit-card">
                            <div className="benefit-icon"><Target size={22} /></div>
                            <h3>Trefuješ míček čistě středem?</h3>
                            <p>Sleduj, jak často míček sedne přímo na ideální místo výpletu a kdy už ztrácíš kontrolu úderem blíž k rámu.</p>
                        </div>

                        <div className="benefit-card">
                            <div className="benefit-icon"><TrendingUp size={22} /></div>
                            <h3>Zlepšuješ se z týdne na týden?</h3>
                            <p>Všechny tréninky zůstávají na jednom místě. Přehledně vidíš délku výměn, styl hry i celkový posun.</p>
                        </div>

                        <div className="benefit-card">
                            <div className="benefit-icon"><Smartphone size={22} /></div>
                            <h3>Žádné kabely, žádná instalace</h3>
                            <p>Stačí otevřít stránku v telefonu nebo na počítači, kliknout na tlačítko a hned jsi připojený k raketě.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Jak to funguje */}
            <section id="jak-to-funguje" className="landing-section landing-section-alt">
                <div className="landing-container">
                    <div className="section-head">
                        <span className="section-kicker">JEDNODUCHÝ START</span>
                        <h2>Stačí tři kroky a máš data z každého tréninku</h2>
                    </div>

                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-num">1</div>
                            <h3>Připneš senzor</h3>
                            <p>Nijak ti nepřekáží v ruce ani nemění pocit ze švihu. V tašce sám usne, aby vydržel nabitý co nejdéle.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-num">2</div>
                            <h3>Otevřeš web a hraješ</h3>
                            <p>Přihlásíš se ke svému účtu, jedním kliknutím spojíš raketu s prohlížečem a pak už se jen bavíš hrou.</p>
                        </div>
                        <div className="step-card">
                            <div className="step-num">3</div>
                            <h3>Koukneš, co ti šlo nejlíp</h3>
                            <p>Po tréninku máš na obrazovce jasné shrnutí – nejtvrdší úder dne, nejdelší výměnu i svůj profil hráče.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Závěrečné CTA (místo předplatného) */}
            <section className="landing-section landing-cta-section">
                <div className="landing-container">
                    <div className="cta-banner">
                        <h2>Připravený vidět svůj tenis jinak?</h2>
                        <p>Založ si vlastní účet během pár sekund a měj všechny své tréninky přehledně na jednom místě.</p>
                        <div className="cta-banner-actions">
                            <button className="btn-clay-pill btn-lg" onClick={onOpenSignup}>
                                Vytvořit účet zdarma <ArrowRight size={18} />
                            </button>
                            <button className="btn-outline-pill btn-lg" onClick={onOpenLogin}>
                                Už mám účet
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

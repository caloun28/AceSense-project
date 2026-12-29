import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function AuthModel({ mode, setMode, onClose, onSignIn, onSignUp }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [info, setInfo] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const isLogin = mode === 'login';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setInfo('');
        setSubmitting(true);

        try {
            if (isLogin) {
                const { error: authErr } = await onSignIn(email, password);
                if (authErr) throw authErr;
                onClose();
            } else {
                const { data, error: authErr } = await onSignUp(email, password);
                if (authErr) throw authErr;
                if (data?.session) {
                    onClose();
                } else {
                    setInfo('Účet byl vytvořen. Zkontroluj svůj e-mail pro potvrzení.');
                }
            }
        } catch (err) {
            setError(err.message || 'Něco se pokazilo, zkus to prosím znovu.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose} aria-label="Zavřít">
                    <X size={20} />
                </button>

                <h2>{isLogin ? 'Přihlášení do AceSense' : 'Vytvořit účet'}</h2>
                <p className="modal-subtitle">
                    {isLogin
                        ? 'Přihlas se pro přístup ke svým tréninkům a statistikám.'
                        : 'Ukládej si všechny údery a sleduj svůj progres v čase.'}
                </p>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-group">
                        <label>E-mail</label>
                        <input
                            type="email"
                            required
                            placeholder="jan@domena.cz"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Heslo</label>
                        <input
                            type="password"
                            required
                            minLength={6}
                            placeholder="Minimálně 6 znaků"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {error && <div className="auth-msg error">{error}</div>}
                    {info && <div className="auth-msg info">{info}</div>}

                    <button type="submit" className="btn-clay-pill w-full" disabled={submitting}>
                        {submitting ? 'Zpracovávám...' : isLogin ? 'Přihlásit se' : 'Zaregistrovat se'}
                    </button>
                </form>

                <div className="modal-switch">
                    {isLogin ? (
                        <>
                            Ještě nemáš účet?{' '}
                            <button type="button" onClick={() => { setMode('signup'); setError(''); setInfo(''); }}>
                                Zaregistrovat se
                            </button>
                        </>
                    ) : (
                        <>
                            Už máš účet?{' '}
                            <button type="button" onClick={() => { setMode('login'); setError(''); setInfo(''); }}>
                                Přihlásit se
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

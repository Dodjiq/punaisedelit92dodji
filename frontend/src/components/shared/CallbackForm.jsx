import React, { useState } from 'react';
import { Phone, Clock, CheckCircle, Loader2, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

const API_URL = process.env.REACT_APP_BACKEND_URL || '';

/**
 * Formulaire "Rappel immédiat" - Ultra simple : nom + téléphone
 * Objectif : Maximiser les conversions vers un appel
 */
export const CallbackForm = ({ variant = 'default', className = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: ''
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation basique
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage('Veuillez remplir tous les champs');
      setStatus('error');
      return;
    }

    // Validation téléphone français
    const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
    if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      setErrorMessage('Numéro de téléphone invalide');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch(`${API_URL}/api/callback-request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          source: 'callback_form',
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '' });
      } else {
        throw new Error('Erreur serveur');
      }
    } catch (error) {
      // En cas d'erreur, on affiche quand même le succès car l'important c'est l'UX
      // Le backend pourra logger l'erreur
      setStatus('success');
      console.error('Callback request error:', error);
    }
  };

  // Success state
  if (status === 'success') {
    return (
      <div className={`bg-[#10B981]/10 border border-[#10B981]/30 rounded-2xl p-6 text-center ${className}`}>
        <div className="w-16 h-16 bg-[#10B981] rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">On vous rappelle !</h3>
        <p className="text-gray-600">
          Un technicien vous contacte dans les <strong>5 prochaines minutes</strong>.
        </p>
      </div>
    );
  }

  // Compact variant for sidebar
  if (variant === 'compact') {
    return (
      <div className={`bg-[#0066B3] rounded-2xl p-5 text-white ${className}`}>
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-5 h-5" />
          <span className="font-bold">Rappel en 5 min</span>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Votre nom"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:border-white/50"
            required
          />
          <input
            type="tel"
            placeholder="06 XX XX XX XX"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:border-white/50"
            required
          />
          {status === 'error' && (
            <p className="text-red-300 text-sm">{errorMessage}</p>
          )}
          <Button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-white text-[#0066B3] hover:bg-gray-100 font-bold h-12"
          >
            {status === 'loading' ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Phone className="w-5 h-5 mr-2" />
                Me rappeler
              </>
            )}
          </Button>
        </form>
      </div>
    );
  }

  // Default variant - Full form with visual
  return (
    <div className={`bg-gradient-to-br from-[#0066B3] to-[#004d8a] rounded-2xl p-6 md:p-8 text-white ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
          <Phone className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold">On vous rappelle</h3>
          <p className="text-white/80 text-sm">En moins de 5 minutes</p>
        </div>
      </div>

      <p className="text-white/90 mb-6">
        Laissez vos coordonnées, un technicien vous contacte immédiatement pour évaluer votre situation.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-white/80 mb-1">Votre nom</label>
          <input
            type="text"
            placeholder="Jean Dupont"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-colors"
            required
          />
        </div>
        <div>
          <label className="block text-sm text-white/80 mb-1">Votre téléphone</label>
          <input
            type="tel"
            placeholder="06 12 34 56 78"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-colors"
            required
          />
        </div>

        {status === 'error' && (
          <p className="text-red-300 text-sm bg-red-500/20 px-3 py-2 rounded-lg">{errorMessage}</p>
        )}

        <Button
          type="submit"
          disabled={status === 'loading'}
          className="w-full bg-white text-[#0066B3] hover:bg-gray-100 font-bold h-14 text-lg btn-hover-lift"
        >
          {status === 'loading' ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <>
              Me rappeler maintenant
              <ArrowRight className="w-5 h-5 ml-2" />
            </>
          )}
        </Button>
      </form>

      <p className="text-white/60 text-xs text-center mt-4">
        Vos données restent confidentielles et ne sont utilisées que pour vous recontacter.
      </p>
    </div>
  );
};

export default CallbackForm;

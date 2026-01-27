import React, { useState } from 'react';
import { X } from 'lucide-react';
import QuickQuoteForm from './QuickQuoteForm';

// ============================================
// MODAL FORMULAIRE DEVIS
// Fond flouté + Animation entrée
// ============================================

const QuoteFormModal = ({ isOpen, onClose, cityName = '' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop flouté */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      
      {/* Modal content */}
      <div className="relative w-full max-w-lg animate-slide-up">
        <QuickQuoteForm 
          cityName={cityName} 
          onClose={onClose}
          isModal={true}
        />
      </div>
    </div>
  );
};

export default QuoteFormModal;

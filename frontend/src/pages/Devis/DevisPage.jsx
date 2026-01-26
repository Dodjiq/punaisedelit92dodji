import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, CheckCircle, ArrowRight,
  User, Home, Bug, Calendar, MessageSquare, Send,
  Building, Shield, ArrowLeft
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '../../components/ui/radio-group';
import { Progress } from '../../components/ui/progress';
import { CONTACT, CITIES } from '../../data/mock';

const DevisPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    clientType: 'particulier',
    // Step 2
    propertyType: '',
    surface: '',
    city: '',
    infestationLevel: '',
    // Step 3
    name: '',
    email: '',
    phone: '',
    message: '',
    urgency: 'normal'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulation d'envoi
    setIsSubmitted(true);
  };

  const progress = (step / 3) * 100;

  if (isSubmitted) {
    return (
      <main className="py-16 md:py-24 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 bg-[#10B981] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-[#1A1A2E] mb-4">
              Demande envoyée avec succès !
            </h1>
            <p className="text-gray-600 mb-8">
              Nous avons bien reçu votre demande de devis. Un conseiller vous contactera 
              dans les <strong>2 heures</strong> (ou dès l'ouverture si demande nocturne).
            </p>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 text-left mb-8">
              <h3 className="font-bold text-[#1A1A2E] mb-4">Récapitulatif de votre demande</h3>
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-500">Type :</span> {formData.clientType === 'particulier' ? 'Particulier' : 'Professionnel'}</p>
                <p><span className="text-gray-500">Bien :</span> {formData.propertyType}</p>
                <p><span className="text-gray-500">Surface :</span> {formData.surface} m²</p>
                <p><span className="text-gray-500">Ville :</span> {formData.city}</p>
                <p><span className="text-gray-500">Contact :</span> {formData.name} - {formData.phone}</p>
              </div>
            </div>
            <a 
              href={`tel:${CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-6 py-3 rounded-full font-bold"
            >
              <Phone className="w-5 h-5" />
              Besoin urgent ? Appelez-nous
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-12 md:py-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
              Demande de devis gratuit
            </h1>
            <p className="text-gray-600">
              Réponse garantie sous 2 heures. Diagnostic et déplacement gratuits.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Étape {step} sur 3</span>
              <span className="text-sm text-gray-500">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between mt-2">
              <span className={`text-xs ${step >= 1 ? 'text-[#0066B3] font-medium' : 'text-gray-400'}`}>Votre profil</span>
              <span className={`text-xs ${step >= 2 ? 'text-[#0066B3] font-medium' : 'text-gray-400'}`}>Votre bien</span>
              <span className={`text-xs ${step >= 3 ? 'text-[#0066B3] font-medium' : 'text-gray-400'}`}>Vos coordonnées</span>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-10">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Profile */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-[#1A1A2E] mb-2">Vous êtes...</h2>
                    <p className="text-gray-500 text-sm mb-6">Sélectionnez votre profil pour un devis adapté</p>
                    
                    <RadioGroup 
                      value={formData.clientType} 
                      onValueChange={(value) => updateFormData('clientType', value)}
                      className="grid md:grid-cols-2 gap-4"
                    >
                      <Label 
                        htmlFor="particulier" 
                        className={`flex items-center gap-4 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                          formData.clientType === 'particulier' 
                            ? 'border-[#0066B3] bg-[#0066B3]/5' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <RadioGroupItem value="particulier" id="particulier" />
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-[#0066B3]/10 rounded-xl flex items-center justify-center">
                            <User className="w-6 h-6 text-[#0066B3]" />
                          </div>
                          <div>
                            <div className="font-bold text-[#1A1A2E]">Particulier</div>
                            <div className="text-sm text-gray-500">Appartement, maison</div>
                          </div>
                        </div>
                      </Label>

                      <Label 
                        htmlFor="professionnel" 
                        className={`flex items-center gap-4 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                          formData.clientType === 'professionnel' 
                            ? 'border-[#0066B3] bg-[#0066B3]/5' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <RadioGroupItem value="professionnel" id="professionnel" />
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-[#0066B3]/10 rounded-xl flex items-center justify-center">
                            <Building className="w-6 h-6 text-[#0066B3]" />
                          </div>
                          <div>
                            <div className="font-bold text-[#1A1A2E]">Professionnel</div>
                            <div className="text-sm text-gray-500">Hôtel, Airbnb, syndic...</div>
                          </div>
                        </div>
                      </Label>
                    </RadioGroup>
                  </div>
                </div>
              )}

              {/* Step 2: Property */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-[#1A1A2E] mb-2">Décrivez votre bien</h2>
                    <p className="text-gray-500 text-sm mb-6">Ces informations nous permettent d'estimer le traitement</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="propertyType" className="text-sm font-medium text-gray-700">Type de bien *</Label>
                      <select
                        id="propertyType"
                        value={formData.propertyType}
                        onChange={(e) => updateFormData('propertyType', e.target.value)}
                        className="mt-1 w-full h-11 px-3 rounded-lg border border-gray-200 focus:border-[#0066B3] focus:ring-1 focus:ring-[#0066B3] outline-none"
                        required
                      >
                        <option value="">Sélectionnez...</option>
                        <option value="studio">Studio</option>
                        <option value="appartement">Appartement</option>
                        <option value="maison">Maison</option>
                        <option value="chambre-hotel">Chambre d'hôtel</option>
                        <option value="local-commercial">Local commercial</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="surface" className="text-sm font-medium text-gray-700">Surface approximative (m²) *</Label>
                      <Input
                        id="surface"
                        type="number"
                        placeholder="ex: 45"
                        value={formData.surface}
                        onChange={(e) => updateFormData('surface', e.target.value)}
                        className="mt-1"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="city" className="text-sm font-medium text-gray-700">Ville *</Label>
                      <select
                        id="city"
                        value={formData.city}
                        onChange={(e) => updateFormData('city', e.target.value)}
                        className="mt-1 w-full h-11 px-3 rounded-lg border border-gray-200 focus:border-[#0066B3] focus:ring-1 focus:ring-[#0066B3] outline-none"
                        required
                      >
                        <option value="">Sélectionnez votre ville...</option>
                        {CITIES.map(city => (
                          <option key={city.id} value={city.name}>{city.name} ({city.postalCode})</option>
                        ))}
                        <option value="autre-92">Autre ville du 92</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="infestationLevel" className="text-sm font-medium text-gray-700">Niveau d'infestation estimé</Label>
                      <select
                        id="infestationLevel"
                        value={formData.infestationLevel}
                        onChange={(e) => updateFormData('infestationLevel', e.target.value)}
                        className="mt-1 w-full h-11 px-3 rounded-lg border border-gray-200 focus:border-[#0066B3] focus:ring-1 focus:ring-[#0066B3] outline-none"
                      >
                        <option value="">Je ne sais pas</option>
                        <option value="debut">Début (quelques piqûres)</option>
                        <option value="modere">Modéré (piqûres fréquentes)</option>
                        <option value="severe">Sévère (punaises visibles)</option>
                        <option value="critique">Critique (infestation massive)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Contact */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-[#1A1A2E] mb-2">Vos coordonnées</h2>
                    <p className="text-gray-500 text-sm mb-6">Pour vous recontacter avec votre devis personnalisé</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <Label htmlFor="name" className="text-sm font-medium text-gray-700">Nom complet *</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Votre nom et prénom"
                        value={formData.name}
                        onChange={(e) => updateFormData('name', e.target.value)}
                        className="mt-1"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="votre@email.com"
                        value={formData.email}
                        onChange={(e) => updateFormData('email', e.target.value)}
                        className="mt-1"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Téléphone *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="06 XX XX XX XX"
                        value={formData.phone}
                        onChange={(e) => updateFormData('phone', e.target.value)}
                        className="mt-1"
                        required
                      />
                    </div>

                    <div className="md:col-span-2">
                      <Label htmlFor="message" className="text-sm font-medium text-gray-700">Message (optionnel)</Label>
                      <Textarea
                        id="message"
                        placeholder="Décrivez votre situation, vos disponibilités..."
                        value={formData.message}
                        onChange={(e) => updateFormData('message', e.target.value)}
                        className="mt-1"
                        rows={4}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <Label className="text-sm font-medium text-gray-700 mb-3 block">Urgence de l'intervention</Label>
                      <RadioGroup 
                        value={formData.urgency} 
                        onValueChange={(value) => updateFormData('urgency', value)}
                        className="flex flex-wrap gap-4"
                      >
                        <Label className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 cursor-pointer transition-all ${
                          formData.urgency === 'urgent' ? 'border-[#E31E24] bg-[#E31E24]/5' : 'border-gray-200'
                        }`}>
                          <RadioGroupItem value="urgent" />
                          <span className="text-sm">Urgent (24-48h)</span>
                        </Label>
                        <Label className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 cursor-pointer transition-all ${
                          formData.urgency === 'normal' ? 'border-[#0066B3] bg-[#0066B3]/5' : 'border-gray-200'
                        }`}>
                          <RadioGroupItem value="normal" />
                          <span className="text-sm">Normal (cette semaine)</span>
                        </Label>
                        <Label className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 cursor-pointer transition-all ${
                          formData.urgency === 'planifie' ? 'border-[#10B981] bg-[#10B981]/5' : 'border-gray-200'
                        }`}>
                          <RadioGroupItem value="planifie" />
                          <span className="text-sm">Planifié (sous 15 jours)</span>
                        </Label>
                      </RadioGroup>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-100">
                {step > 1 ? (
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={prevStep}
                    className="gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Retour
                  </Button>
                ) : (
                  <div></div>
                )}

                {step < 3 ? (
                  <Button 
                    type="button" 
                    onClick={nextStep}
                    className="bg-[#0066B3] hover:bg-[#004A82] gap-2"
                  >
                    Continuer
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button 
                    type="submit"
                    className="bg-[#10B981] hover:bg-[#059669] gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Envoyer ma demande
                  </Button>
                )}
              </div>
            </form>
          </div>

          {/* Contact rapide */}
          <div className="mt-8 bg-[#1A1A2E] rounded-2xl p-6 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-bold mb-1">Besoin d'une réponse immédiate ?</h3>
                <p className="text-gray-400 text-sm">Nos conseillers sont disponibles 7j/7</p>
              </div>
              <a 
                href={`tel:${CONTACT.phoneRaw}`}
                className="flex items-center gap-2 bg-[#E31E24] hover:bg-[#B91C20] text-white px-6 py-3 rounded-full font-bold pulse-glow"
              >
                <Phone className="w-5 h-5" />
                {CONTACT.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default DevisPage;

import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Download, Mail, FileText, User, Briefcase, Palette } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import GlassCard from './GlassCard';
import GlowOrb from './GlowOrb';
import { useScrollReveal } from './useScrollReveal';
import jsPDF from 'jspdf';

const siteTypes = ['Vitrine', 'E-commerce', 'Blog', 'SaaS', 'Portfolio', 'Landing page'];
const pageRanges = ['1-5', '6-10', '11-20', '20+'];
const funcOptions = ['Formulaire de contact', 'Blog', 'Paiement en ligne', 'Compte utilisateur', 'API externe', 'Dashboard admin', 'Chat', 'Réservation'];
const designOptions = ['Minimaliste', 'Coloré', 'Dark mode', 'Light mode', 'Glassmorphe', 'Animé'];
const budgetOptions = ['300-500€', '500-1000€', '1000-3000€', '3000€+'];
const delayOptions = ['Urgent (<7 jours)', 'Normal (2-3 semaines)', 'Flexible'];

const initialForm = {
  nom: '', prenom: '', entreprise: '', poste: '',
  email: '', telephone: '', pays: '', ville: '',
  siteType: '', pages: '', fonctionnalites: [],
  design: '', budget: '', delai: '',
  references: '', message: '', callback: false,
};

export default function MultiStepForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [generated, setGenerated] = useState(false);
  const [titleRef, titleVisible] = useScrollReveal(0.2);

  const set = (key, val) => setForm((p) => ({ ...p, [key]: val }));
  const toggleFunc = (f) => {
    setForm((p) => ({
      ...p,
      fonctionnalites: p.fonctionnalites.includes(f)
        ? p.fonctionnalites.filter((x) => x !== f)
        : [...p.fonctionnalites, f],
    }));
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('NVX Digital — Cahier des charges', 20, 25);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(`Généré le ${new Date().toLocaleDateString('fr-FR')}`, 20, 33);

    doc.setDrawColor(56, 220, 220);
    doc.line(20, 37, 190, 37);

    let y = 47;
    const addField = (label, value) => {
      if (!value) return;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text(`${label} :`, 20, y);
      doc.setFont('helvetica', 'normal');
      doc.text(String(value), 75, y);
      y += 7;
      if (y > 270) { doc.addPage(); y = 20; }
    };

    addField('Nom', form.nom);
    addField('Prénom', form.prenom);
    addField('Entreprise', form.entreprise);
    addField('Poste', form.poste);
    addField('Email', form.email);
    addField('Téléphone', form.telephone);
    addField('Pays', form.pays);
    addField('Ville', form.ville);
    y += 5;
    addField('Type de site', form.siteType);
    addField('Nombre de pages', form.pages);
    addField('Fonctionnalités', form.fonctionnalites.join(', '));
    addField('Design souhaité', form.design);
    addField('Budget', form.budget);
    addField('Délai', form.delai);
    y += 5;
    addField('Références', form.references);
    addField('Message', form.message);
    addField('Rappel souhaité', form.callback ? 'Oui' : 'Non');

    doc.save('cahier-des-charges-nvx-digital.pdf');
    setGenerated(true);
  };

  const buildMailto = () => {
    const body = [
      `Nom: ${form.prenom} ${form.nom}`,
      `Entreprise: ${form.entreprise} (${form.poste})`,
      `Email: ${form.email} | Tél: ${form.telephone}`,
      `Localisation: ${form.ville}, ${form.pays}`,
      '',
      `Type de site: ${form.siteType}`,
      `Pages: ${form.pages}`,
      `Fonctionnalités: ${form.fonctionnalites.join(', ')}`,
      `Design: ${form.design}`,
      `Budget: ${form.budget}`,
      `Délai: ${form.delai}`,
      '',
      `Références: ${form.references}`,
      `Message: ${form.message}`,
      `Rappel souhaité: ${form.callback ? 'Oui' : 'Non'}`,
    ].join('%0D%0A');
    return `mailto:contact@nvx-digital.com?subject=Cahier des charges - ${form.entreprise || form.prenom}&body=${body}`;
  };

  const stepIcons = [User, Briefcase, Palette];
  const stepLabels = ['Informations', 'Projet', 'Finalisation'];

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <GlowOrb color="cyan" size={400} top="10%" right="5%" delay={0} />
      <GlowOrb color="violet" size={350} bottom="20%" left="10%" delay={1.5} />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div
          ref={titleRef}
          className="text-center mb-12"
          style={{
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-inter font-medium mb-4">
            Démarrez votre projet
          </span>
          <h2 className="font-space font-bold text-3xl md:text-5xl text-foreground">
            Votre cahier des charges
          </h2>
          <p className="font-inter text-muted-foreground mt-4 max-w-md mx-auto text-sm">
            Remplissez le formulaire ou{' '}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                const doc = new jsPDF();
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(18);
                doc.text('NVX Digital — Cahier des charges', 20, 25);
                doc.setFontSize(10);
                doc.setFont('helvetica', 'normal');
                doc.text('Remplissez ce document et envoyez-le à contact@nvx-digital.com', 20, 33);
                doc.setDrawColor(56, 220, 220);
                doc.line(20, 37, 190, 37);
                let y = 50;
                const fields = [
                  'Nom', 'Prénom', 'Entreprise', 'Poste', 'Email', 'Téléphone', 'Pays', 'Ville',
                  'Type de site (Vitrine/E-commerce/Blog/SaaS/Portfolio/Landing)',
                  'Nombre de pages (1-5/6-10/11-20/20+)',
                  'Fonctionnalités souhaitées',
                  'Design souhaité (Minimaliste/Coloré/Dark/Light/Glassmorphe/Animé)',
                  'Budget approximatif (300-500€/500-1000€/1000-3000€/3000€+)',
                  'Délai souhaité (Urgent/Normal/Flexible)',
                  'Références de sites aimés',
                  'Message complémentaire',
                ];
                fields.forEach((f) => {
                  doc.setFont('helvetica', 'bold');
                  doc.text(`${f} :`, 20, y);
                  doc.setFont('helvetica', 'normal');
                  doc.line(20, y + 3, 190, y + 3);
                  y += 12;
                  if (y > 270) { doc.addPage(); y = 20; }
                });
                doc.save('cahier-des-charges-vierge-nvx-digital.pdf');
              }}
              className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
            >
              téléchargez le PDF vierge
            </a>
          </p>
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {stepLabels.map((label, i) => {
            const Icon = stepIcons[i];
            return (
              <React.Fragment key={label}>
                {i > 0 && (
                  <div
                    className="w-8 h-px"
                    style={{
                      background: i <= step
                        ? 'linear-gradient(90deg, hsl(185, 80%, 55%), hsl(270, 60%, 60%))'
                        : 'rgba(255,255,255,0.1)',
                    }}
                  />
                )}
                <button
                  onClick={() => i <= step && setStep(i)}
                  className="flex items-center gap-2 transition-all duration-300"
                >
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300"
                    style={{
                      background: i <= step ? 'rgba(56, 220, 220, 0.15)' : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${i <= step ? 'rgba(56, 220, 220, 0.3)' : 'rgba(255,255,255,0.1)'}`,
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" style={{ color: i <= step ? 'hsl(185, 80%, 55%)' : 'hsl(0, 0%, 55%)' }} />
                  </div>
                  <span className={`text-xs font-inter hidden sm:inline ${i <= step ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {label}
                  </span>
                </button>
              </React.Fragment>
            );
          })}
        </div>

        <GlassCard glowColor="cyan" className="p-6 md:p-10">
          {step === 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input placeholder="Prénom" value={form.prenom} onChange={(e) => set('prenom', e.target.value)} className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter" />
              <Input placeholder="Nom" value={form.nom} onChange={(e) => set('nom', e.target.value)} className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter" />
              <Input placeholder="Entreprise" value={form.entreprise} onChange={(e) => set('entreprise', e.target.value)} className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter" />
              <Input placeholder="Poste" value={form.poste} onChange={(e) => set('poste', e.target.value)} className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter" />
              <Input placeholder="Email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter" />
              <Input placeholder="Téléphone" value={form.telephone} onChange={(e) => set('telephone', e.target.value)} className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter" />
              <Input placeholder="Pays" value={form.pays} onChange={(e) => set('pays', e.target.value)} className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter" />
              <Input placeholder="Ville" value={form.ville} onChange={(e) => set('ville', e.target.value)} className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter" />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground font-inter mb-1.5 block">Type de site</label>
                  <Select value={form.siteType} onValueChange={(v) => set('siteType', v)}>
                    <SelectTrigger className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter"><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                    <SelectContent>{siteTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground font-inter mb-1.5 block">Nombre de pages</label>
                  <Select value={form.pages} onValueChange={(v) => set('pages', v)}>
                    <SelectTrigger className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter"><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                    <SelectContent>{pageRanges.map((r) => <SelectItem key={r} value={r}>{r} pages</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground font-inter mb-2 block">Fonctionnalités souhaitées</label>
                <div className="grid grid-cols-2 gap-2">
                  {funcOptions.map((f) => (
                    <label key={f} className="flex items-center gap-2 text-sm font-inter text-foreground/80 cursor-none">
                      <Checkbox
                        checked={form.fonctionnalites.includes(f)}
                        onCheckedChange={() => toggleFunc(f)}
                        className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      />
                      {f}
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground font-inter mb-1.5 block">Design</label>
                  <Select value={form.design} onValueChange={(v) => set('design', v)}>
                    <SelectTrigger className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter"><SelectValue placeholder="Style" /></SelectTrigger>
                    <SelectContent>{designOptions.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground font-inter mb-1.5 block">Budget</label>
                  <Select value={form.budget} onValueChange={(v) => set('budget', v)}>
                    <SelectTrigger className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter"><SelectValue placeholder="Budget" /></SelectTrigger>
                    <SelectContent>{budgetOptions.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground font-inter mb-1.5 block">Délai</label>
                  <Select value={form.delai} onValueChange={(v) => set('delai', v)}>
                    <SelectTrigger className="bg-white/5 border-white/10 rounded-2xl h-12 font-inter"><SelectValue placeholder="Délai" /></SelectTrigger>
                    <SelectContent>{delayOptions.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-muted-foreground font-inter mb-1.5 block">Sites de référence (URLs)</label>
                <Textarea
                  placeholder="https://example.com, https://..."
                  value={form.references}
                  onChange={(e) => set('references', e.target.value)}
                  className="bg-white/5 border-white/10 rounded-2xl font-inter min-h-[80px]"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-inter mb-1.5 block">Message complémentaire</label>
                <Textarea
                  placeholder="Décrivez votre projet en quelques mots..."
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  className="bg-white/5 border-white/10 rounded-2xl font-inter min-h-[100px]"
                />
              </div>
              <label className="flex items-center gap-2 text-sm font-inter text-foreground/80 cursor-none">
                <Checkbox
                  checked={form.callback}
                  onCheckedChange={(v) => set('callback', v)}
                  className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                Je souhaite être rappelé pour un call gratuit
              </label>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
            {step > 0 ? (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="flex items-center gap-1.5 text-sm font-inter text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Précédent
              </button>
            ) : <div />}

            {step < 2 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                className="flex items-center gap-1.5 px-6 py-2.5 rounded-2xl bg-primary text-primary-foreground font-inter font-semibold text-sm hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 transition-all duration-400"
              >
                Suivant <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={generatePDF}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-2xl border border-white/10 bg-white/5 text-foreground font-inter font-medium text-sm hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-400"
                >
                  <Download className="w-4 h-4" /> Télécharger PDF
                </button>
                <a
                  href={buildMailto()}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-primary text-primary-foreground font-inter font-semibold text-sm hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 transition-all duration-400"
                >
                  <Mail className="w-4 h-4" /> Envoyer par email
                </a>
              </div>
            )}
          </div>

          {generated && (
            <div className="mt-4 p-3 rounded-2xl bg-primary/10 border border-primary/20 text-center">
              <p className="text-sm font-inter text-primary">
                ✓ PDF généré ! Envoyez-le à <strong>contact@nvx-digital.com</strong>
              </p>
            </div>
          )}
        </GlassCard>
      </div>
    </section>
  );
}
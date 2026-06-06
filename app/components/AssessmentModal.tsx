"use client";

import { useState } from "react";
import { X, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { submitLead } from "../lib/submitLead";

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AssessmentModal({ isOpen, onClose }: AssessmentModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    experience: "",
    englishLevel: "",
    destination: "",
    visaType: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {};
    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = "Full name is required";
      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Please enter a valid email address";
      }
      if (!formData.phone.trim()) {
        newErrors.phone = "Phone number is required";
      }
    } else if (currentStep === 2) {
      if (!formData.education) newErrors.education = "Please select highest education";
      if (!formData.experience) newErrors.experience = "Please select your work experience";
      if (!formData.englishLevel) newErrors.englishLevel = "Please select English exam status";
    } else if (currentStep === 3) {
      if (!formData.destination) newErrors.destination = "Please select target country";
      if (!formData.visaType) newErrors.visaType = "Please select visa category";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      await submitLead({ formType: "assessment", ...formData });
      setIsSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Submission failed. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      education: "",
      experience: "",
      englishLevel: "",
      destination: "",
      visaType: "",
      message: "",
    });
    setStep(1);
    setIsSubmitted(false);
    setSubmitError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden transform transition-all duration-300 animate-in zoom-in-95">
        
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-brand-primary">
              Profile Assessment
            </h3>
            <p className="text-[10px] text-slate-400 font-medium">
              Free immigration eligibility evaluation
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-650 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress indicator */}
        {!isSubmitted && (
          <div className="w-full bg-slate-100 h-1">
            <div
              className="bg-brand-secondary h-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}

        {/* Form Body */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="py-6 text-center flex flex-col items-center gap-4 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-extrabold text-slate-800">
                  Assessment Request Submitted
                </h4>
                <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                  Thank you, <span className="font-semibold">{formData.name}</span>. An Erick Overseas legal case officer will analyze your profile credentials and call/email you within 24 hours.
                </p>
              </div>
              <button
                onClick={handleReset}
                className="mt-4 px-6 py-2.5 rounded-full bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold transition-colors shadow-sm"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* STEP 1: Contact Details */}
              {step === 1 && (
                <div className="space-y-4 animate-in slide-in-from-right-4 duration-250">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary block mb-1">
                    Step 1 of 3: Contact Info
                  </span>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className={`w-full px-4 py-2 rounded-xl text-xs bg-white border ${
                        errors.name ? "border-red-500" : "border-slate-250"
                      } text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary`}
                    />
                    {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`w-full px-4 py-2 rounded-xl text-xs bg-white border ${
                        errors.email ? "border-red-500" : "border-slate-250"
                      } text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary`}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +971 50 123 4567"
                      className={`w-full px-4 py-2 rounded-xl text-xs bg-white border ${
                        errors.phone ? "border-red-500" : "border-slate-250"
                      } text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary`}
                    />
                    {errors.phone && <p className="text-[10px] text-red-500 mt-1">{errors.phone}</p>}
                  </div>
                </div>
              )}

              {/* STEP 2: Professional Profile */}
              {step === 2 && (
                <div className="space-y-4 animate-in slide-in-from-right-4 duration-250">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary block mb-1">
                    Step 2 of 3: Qualifications
                  </span>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Highest Level of Education *
                    </label>
                    <select
                      name="education"
                      value={formData.education}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 rounded-xl text-xs bg-white border ${
                        errors.education ? "border-red-500" : "border-slate-250"
                      } text-slate-850 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary`}
                    >
                      <option value="">Select Option</option>
                      <option value="Doctorate (PhD)">Doctorate (PhD)</option>
                      <option value="Master's Degree">Master's Degree</option>
                      <option value="Bachelor's Degree">Bachelor's Degree</option>
                      <option value="Three-year Diploma">Three-year College Diploma</option>
                      <option value="High School Graduate">High School Graduate</option>
                    </select>
                    {errors.education && <p className="text-[10px] text-red-500 mt-1">{errors.education}</p>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Years of Work Experience *
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 rounded-xl text-xs bg-white border ${
                        errors.experience ? "border-red-500" : "border-slate-250"
                      } text-slate-850 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary`}
                    >
                      <option value="">Select Option</option>
                      <option value="8+ years">8+ Years</option>
                      <option value="5-8 years">5 - 8 Years</option>
                      <option value="3-5 years">3 - 5 Years</option>
                      <option value="1-2 years">1 - 2 Years</option>
                      <option value="Less than 1 year">Less than 1 Year</option>
                    </select>
                    {errors.experience && <p className="text-[10px] text-red-500 mt-1">{errors.experience}</p>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      English Exam Status *
                    </label>
                    <select
                      name="englishLevel"
                      value={formData.englishLevel}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 rounded-xl text-xs bg-white border ${
                        errors.englishLevel ? "border-red-500" : "border-slate-250"
                      } text-slate-855 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary`}
                    >
                      <option value="">Select Option</option>
                      <option value="IELTS General - Done">IELTS General (Already Cleared)</option>
                      <option value="PTE / TOEFL - Done">PTE Academic or TOEFL (Already Cleared)</option>
                      <option value="Planning to take soon">Planning to take exam soon</option>
                      <option value="Need training support">Need training / exam assistance</option>
                    </select>
                    {errors.englishLevel && <p className="text-[10px] text-red-500 mt-1">{errors.englishLevel}</p>}
                  </div>
                </div>
              )}

              {/* STEP 3: Migration Goals */}
              {step === 3 && (
                <div className="space-y-4 animate-in slide-in-from-right-4 duration-250">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary block mb-1">
                    Step 3 of 3: Target Details
                  </span>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Target Destination *
                    </label>
                    <select
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 rounded-xl text-xs bg-white border ${
                        errors.destination ? "border-red-500" : "border-slate-250"
                      } text-slate-855 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary`}
                    >
                      <option value="">Select Destination</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                      <option value="Ireland">Ireland</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="New Zealand">New Zealand</option>
                      <option value="Germany">Germany</option>
                      <option value="Croatia">Croatia</option>
                      <option value="Poland">Poland</option>
                    </select>
                    {errors.destination && <p className="text-[10px] text-red-500 mt-1">{errors.destination}</p>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Preferred Visa Type *
                    </label>
                    <select
                      name="visaType"
                      value={formData.visaType}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 rounded-xl text-xs bg-white border ${
                        errors.visaType ? "border-red-500" : "border-slate-250"
                      } text-slate-855 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary`}
                    >
                      <option value="">Select Visa Category</option>
                      <option value="Work Visa">Work Visa Assistance</option>
                      <option value="Permanent Residency (PR)">PR Assistance</option>
                      <option value="Student Visa">Student Visa Guidance</option>
                      <option value="Visit Visa">Visit Visa Assistance</option>
                      <option value="Immigration Services">Immigration Services</option>
                      <option value="Documentation">Documentation Support</option>
                    </select>
                    {errors.visaType && <p className="text-[10px] text-red-500 mt-1">{errors.visaType}</p>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Additional Message (Optional)
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Share details about your profession or any specific questions..."
                      className="w-full px-4 py-2 rounded-xl text-xs bg-white border border-slate-250 text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary resize-none"
                    />
                  </div>
                </div>
              )}

              {submitError && step === 3 && (
                <p className="text-[10px] text-red-500 text-center">{submitError}</p>
              )}

              {/* Actions Footer */}
              <div className="flex justify-between items-center gap-4 mt-6 pt-4 border-t border-slate-100">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-250 bg-white text-slate-700 text-xs font-bold hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold transition-all ml-auto cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold transition-all ml-auto cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span>{isSubmitting ? "Submitting..." : "Evaluate Profile"}</span>
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

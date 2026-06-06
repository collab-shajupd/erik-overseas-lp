"use client";

import { useState } from "react";
import { CheckCircle2, ClipboardCheck, MapPin, Phone, Mail, Clock } from "lucide-react";
import { submitLead } from "../lib/submitLead";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    visa: "",
    intake: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }
    if (!formData.country) newErrors.country = "Select a country";
    if (!formData.visa) newErrors.visa = "Select a visa stream";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      await submitLead({ formType: "evaluation", ...formData });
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
      country: "",
      visa: "",
      intake: "",
    });
    setIsSubmitted(false);
    setSubmitError("");
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-4 h-4 text-brand-secondary" />,
      title: "Our Location",
      line1: "API World Tower, 15th Floor, Office No. 1509",
      line2: "Sheikh Zayed Road, Dubai, UAE",
    },
    {
      icon: <Phone className="w-4 h-4 text-brand-secondary" />,
      title: "Direct Phone Line",
      line1: "+971 56 613 6030",
      line2: "Call or WhatsApp for enquiries",
    },
    {
      icon: <Mail className="w-4 h-4 text-brand-secondary" />,
      title: "Email",
      line1: "info@erickoverseas.com",
      line2: "Direct administrative query response",
    },
    {
      icon: <Clock className="w-4 h-4 text-brand-secondary" />,
      title: "Working Hours",
      line1: "Mon - Sat: 10:00 AM - 7:00 PM",
      line2: "Closed on Sundays & Public Holidays",
    },
  ];

  return (
    <section id="eligibility" className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Office Contacts */}
        <div className="md:col-span-6 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-secondary px-3 py-1 rounded-full bg-blue-50">
              Dubai Office
            </span>
            <h2 className="text-3xl font-extrabold text-brand-primary tracking-tight leading-none">
              Get in Touch <br />
              <span className="text-brand-secondary">With Our Branch</span>
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
              Visit our Dubai branch at API World Tower or contact us directly to set up an in-person profiles consultation.
            </p>
          </div>

          {/* Contact Details Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactInfo.map((info, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-slate-50 flex items-center justify-center">
                    {info.icon}
                  </div>
                  <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                    {info.title}
                  </span>
                </div>
                <div className="space-y-0.5 text-left">
                  <span className="block text-sm font-extrabold text-slate-800 leading-tight">
                    {info.line1}
                  </span>
                  <span className="block text-xs text-slate-500 leading-normal">
                    {info.line2}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Blue Profile Evaluation card */}
        <div className="md:col-span-6">
          <div className="rounded-3xl bg-brand-primary text-white p-8 shadow-xl border border-slate-800">
            {isSubmitted ? (
              <div className="py-12 text-center flex flex-col items-center gap-4 animate-in fade-in duration-300">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Details Received!</h3>
                <p className="text-sm text-slate-350 max-w-xs leading-relaxed">
                  Thank you for submitting your profile. An Erick Overseas legal officer will evaluate your documents and reach out shortly.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-6 px-6 py-3 rounded-xl bg-white text-brand-primary hover:bg-slate-100 text-sm font-bold transition-colors"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Headline Info */}
                <div className="space-y-1 pb-2 border-b border-slate-700/60 flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold">Get your Profile</h3>
                    <span className="text-sm text-sky-400 font-bold block uppercase tracking-wider">Evaluated Now</span>
                  </div>
                  <ClipboardCheck className="w-6 h-6 text-sky-400" />
                </div>

                {/* Form fields */}
                <div>
                  <label className="block text-xs font-bold text-slate-350 uppercase mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-900 border ${
                      errors.name ? "border-red-500" : "border-slate-700"
                    } text-white focus:outline-none focus:ring-1 focus:ring-sky-400`}
                  />
                  {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-350 uppercase mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-900 border ${
                        errors.email ? "border-red-500" : "border-slate-700"
                      } text-white focus:outline-none focus:ring-1 focus:ring-sky-400`}
                    />
                    {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-350 uppercase mb-1.5">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+971 50..."
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-900 border ${
                        errors.phone ? "border-red-500" : "border-slate-700"
                      } text-white focus:outline-none focus:ring-1 focus:ring-sky-400`}
                    />
                    {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-350 uppercase mb-1.5">
                      Target Country *
                    </label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-900 border ${
                        errors.country ? "border-red-500" : "border-slate-700"
                      } text-white focus:outline-none focus:ring-1 focus:ring-sky-400`}
                    >
                      <option value="">Select</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                      <option value="Ireland">Ireland</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="New Zealand">New Zealand</option>
                      <option value="Germany">Germany</option>
                      <option value="Croatia">Croatia</option>
                      <option value="Poland">Poland</option>
                    </select>
                    {errors.country && <p className="text-xs text-red-400 mt-1">{errors.country}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-350 uppercase mb-1.5">
                      Visa Stream *
                    </label>
                    <select
                      name="visa"
                      value={formData.visa}
                      onChange={handleChange}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-900 border ${
                        errors.visa ? "border-red-500" : "border-slate-700"
                      } text-white focus:outline-none focus:ring-1 focus:ring-sky-400`}
                    >
                      <option value="">Select</option>
                      <option value="Skilled PR">Skilled Worker / PR</option>
                      <option value="Study Visa">Student Guidance</option>
                      <option value="Work Permit">Work Visa Assistance</option>
                      <option value="Visit Visa">Visit Visa Assistance</option>
                      <option value="Immigration Services">Immigration Services</option>
                      <option value="Documentation">Documentation Support</option>
                    </select>
                    {errors.visa && <p className="text-xs text-red-400 mt-1">{errors.visa}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-350 uppercase mb-1.5">
                    Timeline (Intake)
                  </label>
                  <select
                    name="intake"
                    value={formData.intake}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-1 focus:ring-sky-400"
                  >
                    <option value="Immediate">Immediate (Within 3 Months)</option>
                    <option value="6 Months">Within 6 Months</option>
                    <option value="Next Year">Next Year Plan</option>
                  </select>
                </div>

                {submitError && (
                  <p className="text-xs text-red-400 text-center">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-4 py-3.5 rounded-xl text-sm font-extrabold text-white bg-brand-accent hover:opacity-90 transition-all uppercase tracking-wider cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Evaluate Profile"}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}

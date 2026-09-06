import React, { useState, useEffect, FormEvent, MouseEvent } from "react";
import { Phone, X, Send } from "lucide-react";

const WHATSAPP_NUMBER = "916363308821";
const CALL_NUMBER = "+916363308821";

type ViewState = "card" | "form" | "pill";

// Official WhatsApp SVG Icon Component
function RealWhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.507 14.307c-.254-.127-1.503-.742-1.736-.827-.233-.085-.403-.127-.573.127-.17.254-.658.827-.807.997-.148.17-.297.191-.551.064-.254-.127-1.074-.396-2.046-1.263-.757-.675-1.268-1.509-1.417-1.764-.148-.255-.016-.393.111-.519.115-.114.254-.297.382-.446.127-.149.17-.255.255-.425.085-.17.042-.319-.021-.446-.064-.127-.573-1.38-.785-1.89-.207-.497-.417-.43-.573-.438l-.488-.008c-.17 0-.446.064-.679.319-.233.255-.892.871-.892 2.124s.913 2.463 1.04 2.633c.127.17 1.797 2.744 4.354 3.847.608.263 1.083.42 1.454.538.611.194 1.167.167 1.606.101.49-.074 1.503-.615 1.715-1.21.213-.594.213-1.104.149-1.21-.064-.107-.234-.17-.488-.297zm-5.467 6.402c-1.848 0-3.663-.497-5.263-1.442l-.377-.224-3.916 1.027 1.045-3.818-.246-.391c-1.036-1.648-1.583-3.559-1.583-5.521 0-5.656 4.601-10.258 10.262-10.258 2.74 0 5.316 1.067 7.251 3.003 1.936 1.936 3.002 4.512 3.002 7.253 0 5.657-4.602 10.258-10.262 10.258zm8.705-18.966c-2.325-2.264-5.419-3.511-8.71-3.511-6.786 0-12.308 5.522-12.308 12.309 0 2.169.567 4.288 1.646 6.155l-1.748 6.386 6.536-1.714c1.802.983 3.834 1.501 5.874 1.501h.005c6.784 0 12.308-5.522 12.308-12.309 0-3.287-1.28-6.377-3.603-8.705z" />
    </svg>
  );
}

export function FloatingActions() {
  const [mounted, setMounted] = useState(false);
  const [viewState, setViewState] = useState<ViewState>("card");
  const [isVisible, setIsVisible] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    brainTreatment: "",
    spineTreatment: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    treatment: "",
  });

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  const handleClose = (e: MouseEvent) => {
    e.stopPropagation();
    setViewState("pill");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    let valid = true;
    const newErrors = { name: "", phone: "", treatment: "" };

    if (!formData.name.trim()) {
      newErrors.name = "Please enter patient name";
      valid = false;
    }

    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (cleanPhone.length < 7 || cleanPhone.length > 13) {
      newErrors.phone = "Please enter a valid phone number";
      valid = false;
    }

    if (!formData.brainTreatment && !formData.spineTreatment) {
      newErrors.treatment = "Select at least one Brain or Spine treatment";
      valid = false;
    }

    setErrors(newErrors);
    if (!valid) return;

    let details = "";
    if (formData.brainTreatment) details += `\n*Brain Treatment:* ${formData.brainTreatment}`;
    if (formData.spineTreatment) details += `\n*Spine Treatment:* ${formData.spineTreatment}`;

    const msg =
      `*New Consultation Inquiry - Dr. Niranjana Rajagopal*\n` +
      `*Patient Name:* ${formData.name.trim()}\n` +
      `*Phone:* ${formData.countryCode} ${formData.phone.trim()}` +
      details;

    window.open(
      `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  return (
    <div
      className={`fixed right-4 bottom-5 z-50 transition-all duration-700 sm:right-6 sm:bottom-7 ${
        isVisible ? "translate-x-0 opacity-100" : "translate-x-32 opacity-0 pointer-events-none"
      }`}
    >
      {/* STATE 1: FLOATING CARD */}
      {viewState === "card" && (
        <div className="flex flex-col items-end gap-3">
          <div
            onClick={() => setViewState("form")}
            className="w-[310px] max-w-[90vw] cursor-pointer overflow-hidden rounded-2xl bg-white shadow-2xl transition hover:scale-[1.01]"
          >
            <div className="flex items-center gap-2.5 bg-[#25D366] px-4 py-2.5 text-white">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white p-1">
                <img
                  src="/medical-support.png"
                  alt="Support"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="text-sm font-bold tracking-wide">Chat with us!</span>
            </div>
            <div className="flex items-center gap-3 bg-white p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 p-1">
                <img
                  src="/medical-support.png"
                  alt="Support"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="truncate text-sm font-bold text-slate-900">Dr. Niranjana Rajagopal</div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-[#25D366]"></span> Online
                </div>
              </div>
              <span className="rounded border border-slate-300 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                WhatsApp
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${CALL_NUMBER}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg transition hover:scale-105"
              title="Call Us"
            >
              <Phone className="h-5 w-5" fill="currentColor" />
            </a>
            <button
              type="button"
              onClick={handleClose}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
              title="Close"
            >
              <X className="h-5 w-5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      )}

      {/* STATE 2: FORM POPUP */}
      {viewState === "form" && (
        <div className="flex flex-col items-end gap-3">
          <div className="w-[310px] max-w-[90vw] overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center gap-2.5 bg-[#25D366] px-4 py-2.5 text-white">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white p-1">
                <img
                  src="/medical-support.png"
                  alt="Support"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="text-sm font-bold tracking-wide">Chat with us!</span>
            </div>

            <div className="p-3.5">
              <div className="mb-2 flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 p-1">
                  <img
                    src="/medical-support.png"
                    alt="Support"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="truncate text-xs font-bold text-slate-900">Dr. Niranjana Rajagopal</div>
                  <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]"></span> Online
                  </div>
                </div>
                <span className="rounded border border-slate-300 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                  WhatsApp
                </span>
              </div>

              <p className="mb-2.5 text-[11px] leading-tight text-slate-500">
                Form details won't reach us until you send a WhatsApp message!
              </p>

              <form onSubmit={handleSubmit} className="space-y-2">
                <div>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: "" });
                    }}
                    placeholder="Patient Full Name*"
                    className={`h-9 w-full rounded-lg border px-2.5 text-xs font-semibold text-slate-900 outline-none transition focus:border-[#25D366] ${
                      errors.name ? "border-red-500" : "border-slate-300"
                    }`}
                  />
                  {errors.name && <div className="mt-0.5 text-[10.5px] font-semibold text-red-500">{errors.name}</div>}
                </div>

                <div>
                  <div className="flex gap-1.5">
                    <select
                      value={formData.countryCode}
                      onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                      className="h-9 w-20 rounded-lg border border-slate-300 bg-slate-50 px-1.5 text-xs font-bold text-slate-800 outline-none"
                    >
                      <option value="+91">IN +91</option>
                      <option value="+1">US +1</option>
                      <option value="+44">UK +44</option>
                      <option value="+971">UAE +971</option>
                    </select>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: "" });
                      }}
                      placeholder="Phone Number*"
                      className={`h-9 flex-1 rounded-lg border px-2.5 text-xs font-semibold text-slate-900 outline-none transition focus:border-[#25D366] ${
                        errors.phone ? "border-red-500" : "border-slate-300"
                      }`}
                    />
                  </div>
                  {errors.phone && <div className="mt-0.5 text-[10.5px] font-semibold text-red-500">{errors.phone}</div>}
                </div>

                <select
                  value={formData.brainTreatment}
                  onChange={(e) => {
                    setFormData({ ...formData, brainTreatment: e.target.value });
                    if (errors.treatment) setErrors({ ...errors, treatment: "" });
                  }}
                  className="h-9 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#25D366]"
                >
                  <option value="">Select Brain Treatment</option>
                  <option value="Brain Aneurysm Treatment">Brain Aneurysm Treatment</option>
                  <option value="Brain Tumor Surgery">Brain Tumor Surgery</option>
                  <option value="Headache / Migraine Treatment">Headache / Migraine Treatment</option>
                  <option value="Hydrocephalus Treatment">Hydrocephalus Treatment</option>
                  <option value="Head Injury Treatment">Head Injury Treatment</option>
                  <option value="Blood Clot in Brain Treatment">Blood Clot in Brain Treatment</option>
                  <option value="Brain Tumor Care">Brain Tumor Care</option>
                  <option value="Stroke Treatment">Stroke Treatment</option>
                </select>

                <select
                  value={formData.spineTreatment}
                  onChange={(e) => {
                    setFormData({ ...formData, spineTreatment: e.target.value });
                    if (errors.treatment) setErrors({ ...errors, treatment: "" });
                  }}
                  className="h-9 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#25D366]"
                >
                  <option value="">Select Spine Treatment</option>
                  <option value="Back Pain Treatment">Back Pain Treatment</option>
                  <option value="Cervical Spine Surgery">Cervical Spine Surgery</option>
                  <option value="Degenerative Disc Disease">Degenerative Disc Disease</option>
                  <option value="Disc Replacement Surgery">Disc Replacement Surgery</option>
                  <option value="Scoliosis Treatment">Scoliosis Treatment</option>
                  <option value="Spinal Stenosis Surgery">Spinal Stenosis Surgery</option>
                  <option value="Atlanto-Axial Dislocation Treatment">Atlanto-Axial Dislocation Treatment</option>
                  <option value="Spinal Tuberculosis Treatment">Spinal Tuberculosis Treatment</option>
                  <option value="Endoscopic Removal of Spinal Tumors">Endoscopic Removal of Spinal Tumors</option>
                </select>

                {errors.treatment && (
                  <div className="text-[10.5px] font-semibold text-red-500">{errors.treatment}</div>
                )}

                <button
                  type="submit"
                  className="flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-[#25D366] text-xs font-bold text-white transition hover:bg-[#1ebe57]"
                >
                  Inquire on WhatsApp
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
            title="Close"
          >
            <X className="h-5 w-5 stroke-[2.5]" />
          </button>
        </div>
      )}

      {/* STATE 3: PILL BUTTON */}
      {viewState === "pill" && (
        <div className="flex items-center gap-2.5">
          <a
            href={`tel:${CALL_NUMBER}`}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg transition hover:scale-105"
            title="Call Us"
          >
            <Phone className="h-5 w-5" fill="currentColor" />
          </a>
          <button
            type="button"
            onClick={() => setViewState("form")}
            className="flex items-center gap-2 rounded-full bg-[#25D366] py-1.5 pr-2 pl-4 text-xs font-bold text-white shadow-lg transition hover:scale-105"
          >
            <span>Chat with us!</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#25D366]">
              <RealWhatsAppIcon className="h-4 w-4" />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

export default FloatingActions;
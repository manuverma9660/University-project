"use client";

import { SiteIcon } from "@/components/site-icon";
import { useState, type FormEvent } from "react";
import { admissionsGmailHref, siteConfig } from "@/lib/site-config";

const courses = [
  "Clinical Embryology & ART",
  "Cancer Biology",
  "Stem Cell & Regenerative Medicine",
  "Nutrigenetics & Personalized Nutrition",
  "Molecular Medicine",
  "Neuroscience",
  "Not sure yet",
];

export function HomeEnquiryForm({ variant = "home" }: { variant?: "home" | "enquire" }) {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [age, setAge] = useState("");
  const underEighteen = age !== "" && Number(age) < 18;

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || isSubmitting) return;
    setIsSubmitting(true);
    setMessage("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form).entries()), formType: "admissions", topic: variant === "home" ? "homepage-enquiry" : "enquire-page" }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We could not save your enquiry. Please try again.");
      setMessageType("success");
      setMessage("Thank you. Your enquiry has been sent.");
      form.reset();
      setAge("");
    } catch (error) {
      setMessageType("error");
      setMessage(error instanceof Error ? error.message : "We could not save your enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return <form className="home-enquiry-card" id={variant === "home" ? "home-enquiry" : "enquiry-form"} onSubmit={submitEnquiry}>
    <div className="home-enquiry-head">
      <h2>{variant === "enquire" ? "Share your question" : "Ask an admissions counsellor"}</h2>
      {variant === "home" ? <p>Tell us what you would like to study. A counsellor will call you back.</p> : <p>Call or WhatsApp <a href={`https://wa.me/${siteConfig.admissionsPhone.replaceAll(" ", "").replace("+", "")}`}>{siteConfig.admissionsPhone}</a> · Email <a href={`mailto:${siteConfig.admissionsEmail}`}>{siteConfig.admissionsEmail}</a></p>}
    </div>
    <fieldset>
      <legend>Who is filling in this form?</legend>
      <div className="home-role-options">
        <label><input type="radio" name="role" value="Student" required /><span>I am a student</span></label>
        <label><input type="radio" name="role" value="Parent or guardian" /><span>Parent or guardian</span></label>
      </div>
    </fieldset>
    <div className="home-form-pair">
      <label>Your age<input name="age" type="number" min="1" max="100" inputMode="numeric" required value={age} onChange={event => setAge(event.target.value)} /></label>
      <label>Your full name<input name="name" autoComplete="name" minLength={2} maxLength={100} placeholder="Enter your full name" required /></label>
    </div>
    <div className="home-form-pair">
      <label>Mobile number<input name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} placeholder="10-digit mobile number" required /></label>
      <label>Email address <small>(optional)</small><input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" /></label>
    </div>
    <label>Course of interest<select name="programme" defaultValue="Not sure yet" required>{courses.map(course => <option key={course}>{course}</option>)}</select></label>
    <div className="home-form-pair">
      <label>Level <small>(optional)</small><select name="level" defaultValue=""><option value="">Choose a level</option>{["B.Sc", "M.Sc", "PG Diploma", "PhD", "Not sure yet"].map(level => <option key={level}>{level}</option>)}</select></label>
      <label>Preferred campus <small>(optional)</small><select name="campus" defaultValue="Not sure yet"><option>Not sure yet</option><option>Mohali</option><option>Hoshiarpur</option><option>Shimla Hills (Waknaghat)</option><option>Bhopal</option><option>Vaishali</option><option>Hazaribagh</option></select></label>
    </div>
    {underEighteen && <fieldset className="home-guardian-fields">
      <legend>Parent or guardian details (student under 18)</legend>
      <label>Parent or guardian's name<input name="guardianName" minLength={2} maxLength={100} required /></label>
      <label>Parent or guardian's mobile number<input name="guardianPhone" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} required /></label>
      <label className="home-consent"><input type="checkbox" name="guardianConsent" value="on" required /><span>I am the parent or guardian and I agree to this enquiry.</span></label>
    </fieldset>}
    <fieldset className="home-consent-options">
      <legend>How may we contact you?</legend>
      <label className="home-consent"><input type="checkbox" name="consent" value="on" required={variant === "home"} /><span>I agree that ITHS may call me about my enquiry.</span></label>
      <label className="home-consent"><input type="checkbox" name="whatsappConsent" value="on" /><span>I agree that ITHS may message me on WhatsApp about my enquiry.</span></label>
    </fieldset>
    <small className="home-form-note">Read our <a href="/privacy-policy/">privacy notice</a>.</small>
    <button className="button button-red home-enquiry-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Send enquiry"} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></button>
    {variant === "home" && <small className="home-form-note">Or call the admission helpline on <a href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>{siteConfig.admissionsPhone}</a>. You can also email <a href={admissionsGmailHref}>{siteConfig.admissionsEmail}</a>.</small>}
    {message && <p className={`form-message form-${messageType}`} role={messageType === "error" ? "alert" : "status"}>{message}</p>}
  </form>;
}

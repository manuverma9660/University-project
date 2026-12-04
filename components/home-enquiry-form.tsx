"use client";

import { SiteIcon } from "@/components/site-icon";
import { useEffect, useState, type FormEvent } from "react";
import { campuses, departments } from "@/lib/site-content";
import { admissionsGmailHref, siteConfig } from "@/lib/site-config";

export function HomeEnquiryForm() {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!message) return;
    const timeout = window.setTimeout(() => {
      if (messageType === "success") window.location.reload();
      else setMessage("");
    }, 2000);
    return () => window.clearTimeout(timeout);
  }, [message, messageType]);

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
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form).entries()), formType: "admissions", topic: "homepage-enquiry" }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We could not save your enquiry. Please try again.");
      setMessageType("success");
      setMessage("Thank you. Your enquiry has been saved in ITHS records.");
      form.reset();
    } catch (error) {
      setMessageType("error");
      setMessage(error instanceof Error ? error.message : "We could not save your enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }
  return <form className="home-enquiry-card" id="home-enquiry" onSubmit={submitEnquiry}>
    <div className="home-enquiry-head">
      <h2>Enquire now</h2>
      <p>Speak to an admissions counsellor. Let us help you find your next step.</p>
    </div>
    <fieldset>
      <legend>Who is filling in this form?</legend>
      <div className="home-role-options">
        <label><input type="radio" name="role" value="Student" required /><span>I am a student</span></label>
        <label><input type="radio" name="role" value="Parent or guardian" /><span>Parent / guardian</span></label>
      </div>
    </fieldset>
    <label>Your full name<input name="name" autoComplete="name" minLength={2} maxLength={100} placeholder="Enter your full name" required /></label>
    <div className="home-form-pair">
      <label>Mobile number<input name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} placeholder="10-digit mobile number" required /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required /></label>
    </div>
    <div className="home-form-pair">
      <label>Programme of interest<select name="programme" defaultValue="" required><option value="" disabled>Choose a programme</option>{departments.map(item => <optgroup key={item.href} label={item.shortTitle}>{item.programmes.map(programme => <option key={programme}>{programme.length > 12 ? programme : `${programme} ${item.shortTitle}`}</option>)}</optgroup>)}</select></label>
      <label>Preferred campus <small>(optional)</small><select name="campus" defaultValue="Not sure yet"><option>Not sure yet</option>{campuses.map(item => <option key={item.href}>{item.title}</option>)}</select></label>
    </div>
    <label className="home-consent"><input type="checkbox" name="consent" required /><span>I agree that ITHS may use these details to answer my enquiry and help me with admissions.</span></label>
    <button className="button button-red home-enquiry-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Submit enquiry"} <span aria-hidden="true"><SiteIcon name="arrowRight" /></span></button>
    <small className="home-form-note">Your enquiry is saved to ITHS records. For urgent questions, <a href={`tel:${siteConfig.admissionsPhone.replaceAll(" ", "")}`}>call admissions</a> or <a href={admissionsGmailHref} target="_blank" rel="noopener noreferrer">email admissions</a>.</small>
    {message && <p className={`form-message form-${messageType}`} role={messageType === "error" ? "alert" : "status"}>{message}</p>}
  </form>;
}

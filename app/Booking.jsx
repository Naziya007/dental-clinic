"use client";
import { phone } from "./clinic";

import { useState } from "react";
export default function Booking() {
  const [status, set] = useState("");
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    set("Saving...");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        body: new FormData(form),
      });
      if (!res.ok) throw Error();
      form.reset();
      set("Request saved. Your appointment is pending confirmation.");
    } catch {
      set("Could not save. Check your phone number and try again.");
    }
  }
  return (
    <form onSubmit={submit}>
      <div className="book-form_row">
        <div className="form_field">
          <label htmlFor="booking-name" className="form_label">
            Your name
          </label>
          <input
            className="form_input w-input"
            maxLength="256"
            name="Name"
            data-name="Name"
            placeholder="Emma Rogers"
            type="text"
            id="booking-name"
            required
          />
        </div>
        <div className="form_field">
          <label htmlFor="booking-phone" className="form_label">
            Phone
          </label>
          <input
            className="form_input w-input"
            maxLength="256"
            name="Phone"
            data-name="Phone"
            placeholder={phone}
            type="tel"
            minLength={7}
            id="booking-phone"
            required
          />
        </div>
      </div>
      <div className="form_field">
        <div className="form_label">Treatment</div>
        <div className="radio-group">
          <label htmlFor="treatment-1" className="radio-pill">
            <input
              type="radio"
              data-name="Treatment"
              id="treatment-1"
              name="Treatment"
              className="w-form-formradioinput radio-pill_input w-radio-input"
              value="Check-up"
            />
            <span className="radio-pill_label">Check-up</span>
          </label>
          <label htmlFor="treatment-2" className="radio-pill">
            <input
              type="radio"
              data-name="Treatment"
              id="treatment-2"
              name="Treatment"
              className="w-form-formradioinput radio-pill_input w-radio-input"
              value="Implants"
            />
            <span className="radio-pill_label">Implants</span>
          </label>
          <label htmlFor="treatment-3" className="radio-pill">
            <input
              type="radio"
              data-name="Treatment"
              id="treatment-3"
              name="Treatment"
              className="w-form-formradioinput radio-pill_input w-radio-input"
              value="Aligners"
            />
            <span className="radio-pill_label">Aligners</span>
          </label>
          <label htmlFor="treatment-4" className="radio-pill">
            <input
              type="radio"
              data-name="Treatment"
              id="treatment-4"
              name="Treatment"
              className="w-form-formradioinput radio-pill_input w-radio-input"
              value="Veneers"
            />
            <span className="radio-pill_label">Veneers</span>
          </label>
          <label htmlFor="treatment-5" className="radio-pill">
            <input
              type="radio"
              data-name="Treatment"
              id="treatment-5"
              name="Treatment"
              className="w-form-formradioinput radio-pill_input w-radio-input"
              value="Whitening"
            />
            <span className="radio-pill_label">Whitening</span>
          </label>
          <label htmlFor="treatment-6" className="radio-pill">
            <input
              type="radio"
              data-name="Treatment"
              id="treatment-6"
              name="Treatment"
              className="w-form-formradioinput radio-pill_input w-radio-input"
              value="Kids"
            />
            <span className="radio-pill_label">Kids</span>
          </label>
        </div>
      </div>
      <div className="form_field">
        <div className="form_label">Preferred day</div>
        <div className="day-picker">
          <label htmlFor="day-1" className="day-tile">
            <input
              type="radio"
              data-name="Preferred Day"
              id="day-1"
              name="Preferred Day"
              className="w-form-formradioinput day-tile_input w-radio-input"
              value="Monday"
            />
            <span className="day-tile_name">Mon</span>
            <span className="day-tile_note">8-8</span>
          </label>
          <label htmlFor="day-2" className="day-tile">
            <input
              type="radio"
              data-name="Preferred Day"
              id="day-2"
              name="Preferred Day"
              className="w-form-formradioinput day-tile_input w-radio-input"
              value="Tuesday"
            />
            <span className="day-tile_name">Tue</span>
            <span className="day-tile_note">8-8</span>
          </label>
          <label htmlFor="day-3" className="day-tile">
            <input
              type="radio"
              data-name="Preferred Day"
              id="day-3"
              name="Preferred Day"
              className="w-form-formradioinput day-tile_input w-radio-input"
              value="Wednesday"
            />
            <span className="day-tile_name">Wed</span>
            <span className="day-tile_note">8-8</span>
          </label>
          <label htmlFor="day-4" className="day-tile">
            <input
              type="radio"
              data-name="Preferred Day"
              id="day-4"
              name="Preferred Day"
              className="w-form-formradioinput day-tile_input w-radio-input"
              value="Thursday"
            />
            <span className="day-tile_name">Thu</span>
            <span className="day-tile_note">8-8</span>
          </label>
          <label htmlFor="day-5" className="day-tile">
            <input
              type="radio"
              data-name="Preferred Day"
              id="day-5"
              name="Preferred Day"
              className="w-form-formradioinput day-tile_input w-radio-input"
              value="Friday"
            />
            <span className="day-tile_name">Fri</span>
            <span className="day-tile_note">8-8</span>
          </label>
          <label htmlFor="day-6" className="day-tile">
            <input
              type="radio"
              data-name="Preferred Day"
              id="day-6"
              name="Preferred Day"
              className="w-form-formradioinput day-tile_input w-radio-input"
              value="Saturday"
            />
            <span className="day-tile_name">Sat</span>
            <span className="day-tile_note">9-6</span>
          </label>
          <label htmlFor="day-7" className="day-tile">
            <input
              type="radio"
              data-name="Preferred Day"
              id="day-7"
              name="Preferred Day"
              className="w-form-formradioinput day-tile_input w-radio-input"
              value="Sunday"
            />
            <span className="day-tile_name">Sun</span>
            <span className="day-tile_note">9-4</span>
          </label>
        </div>
      </div>
      <div className="form_field">
        <div className="form_label">Preferred time</div>
        <div className="radio-group">
          <label htmlFor="time-1" className="radio-pill">
            <input
              type="radio"
              data-name="Preferred Time"
              id="time-1"
              name="Preferred Time"
              className="w-form-formradioinput radio-pill_input w-radio-input"
              value="Morning 8-12"
            />
            <span className="radio-pill_label">Morning 8-12</span>
          </label>
          <label htmlFor="time-2" className="radio-pill">
            <input
              type="radio"
              data-name="Preferred Time"
              id="time-2"
              name="Preferred Time"
              className="w-form-formradioinput radio-pill_input w-radio-input"
              value="Afternoon 12-16"
            />
            <span className="radio-pill_label">Afternoon 12-4</span>
          </label>
          <label htmlFor="time-3" className="radio-pill">
            <input
              type="radio"
              data-name="Preferred Time"
              id="time-3"
              name="Preferred Time"
              className="w-form-formradioinput radio-pill_input w-radio-input"
              value="Evening 16-20"
            />
            <span className="radio-pill_label">Evening 4-8</span>
          </label>
        </div>
      </div>
      <div className="form_field">
        <label htmlFor="booking-message" className="form_label">
          Anything we should know?
        </label>
        <textarea
          placeholder="Tell us what bothers you"
          maxLength="5000"
          id="booking-message"
          name="Message"
          data-name="Message"
          className="form_input is-textarea w-input"
        ></textarea>
      </div>
      <input
        type="submit"
        data-wait="Please wait..."
        className="button is-blue is-full w-button"
        disabled={status === "Saving..."}
        value="Request a visit"
      />
      <p role="status" className="mt-3 text-sm font-semibold">
        {status}
      </p>
    </form>
  );
}

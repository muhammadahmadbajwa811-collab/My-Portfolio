/*
  ============================================
  contact.js — message form validation + send
  ============================================
  Checks name, email, subject, message.
  Sends to Gmail through FormSubmit.
  Extra safety: honeypot, length limits, rate limit,
  safe DOM updates (no trusting server HTML).
  ============================================
*/

import "./site.js";
import contactInfo from "../data/contact.json";

const MY_EMAIL = contactInfo.email;
const FORMSUBMIT_URL = "https://formsubmit.co/ajax/" + MY_EMAIL;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const NAME_RE = /^[\p{L}\p{M}' .\-]+$/u;

const LIMITS = {
  name: { min: 2, max: 60 },
  email: { max: 100 },
  subject: { min: 3, max: 100 },
  message: { min: 20, max: 2000 },
};

/* Stop spam bursts from one browser (client-side; not a full server firewall) */
const RATE_KEY = "portfolio_contact_sends";
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 3;

function readSendLog() {
  try {
    const raw = sessionStorage.getItem(RATE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const now = Date.now();
    return Array.isArray(list)
      ? list.filter(function (t) {
          return typeof t === "number" && now - t < RATE_WINDOW_MS;
        })
      : [];
  } catch (e) {
    return [];
  }
}

function recordSend() {
  try {
    const list = readSendLog();
    list.push(Date.now());
    sessionStorage.setItem(RATE_KEY, JSON.stringify(list));
  } catch (e) {
    /* storage blocked — ignore */
  }
}

function isRateLimited() {
  return readSendLog().length >= RATE_MAX;
}

/* Strip control characters that can break headers / logs */
function cleanText(value) {
  return String(value || "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

const form = document.getElementById("contact-form");
if (!form) {
  /* Not on the contact page */
} else {
  const fields = ["name", "email", "subject", "message"];
  const touched = {};

  function validateField(field, value) {
    const trimmed = cleanText(value);

    if (field === "name") {
      if (!trimmed) return "Please enter your name.";
      if (trimmed.length < LIMITS.name.min) {
        return "Name must be at least " + LIMITS.name.min + " characters.";
      }
      if (trimmed.length > LIMITS.name.max) {
        return "Name must be under " + LIMITS.name.max + " characters.";
      }
      if (!NAME_RE.test(trimmed)) {
        return "Name can only include letters, spaces, hyphens, and apostrophes.";
      }
      return "";
    }

    if (field === "email") {
      if (!trimmed) return "Please enter your email address.";
      if (trimmed.length > LIMITS.email.max) {
        return "Email must be under " + LIMITS.email.max + " characters.";
      }
      if (/\s/.test(trimmed) || !EMAIL_RE.test(trimmed)) {
        return "Please enter a valid email address (e.g. name@example.com).";
      }
      return "";
    }

    if (field === "subject") {
      if (!trimmed) return "Please enter a purpose or subject.";
      if (trimmed.length < LIMITS.subject.min) {
        return (
          "Subject must be at least " + LIMITS.subject.min + " characters."
        );
      }
      if (trimmed.length > LIMITS.subject.max) {
        return "Subject must be under " + LIMITS.subject.max + " characters.";
      }
      return "";
    }

    if (field === "message") {
      if (!trimmed) return "Please write your message.";
      if (trimmed.length < LIMITS.message.min) {
        return (
          "Message must be at least " + LIMITS.message.min + " characters."
        );
      }
      if (trimmed.length > LIMITS.message.max) {
        return "Message must be under " + LIMITS.message.max + " characters.";
      }
      return "";
    }

    return "";
  }

  function setError(field, msg) {
    const input = document.getElementById("contact-" + field);
    const err = document.getElementById("contact-" + field + "-error");
    if (err) err.textContent = msg || "";
    if (input) input.classList.toggle("field-input-error", Boolean(msg));
  }

  function showFormError(text) {
    const formError = document.getElementById("form-error");
    if (!formError) return;
    formError.textContent = text;
    formError.classList.remove("hidden");
  }

  function showSuccess() {
    const panel = document.getElementById("form-panel");
    if (!panel) return;

    const box = document.createElement("div");
    box.className = "glass rounded-xl p-6 sm:p-8";

    const title = document.createElement("h2");
    title.className = "heading-md text-xl sm:text-2xl";
    title.textContent = "Message sent";

    const copy = document.createElement("p");
    copy.className = "mt-3 text-[var(--color-ink-soft)]";
    copy.textContent =
      "Thanks for reaching out. I'll get back to you as soon as I can.";

    const actions = document.createElement("div");
    actions.className = "mt-6 flex flex-wrap gap-3";

    const again = document.createElement("button");
    again.type = "button";
    again.className = "btn-primary";
    again.textContent = "Send another message";
    again.addEventListener("click", function () {
      location.reload();
    });

    const home = document.createElement("a");
    home.href = "index.html";
    home.className = "btn-ghost";
    home.textContent = "Back to home";

    actions.appendChild(again);
    actions.appendChild(home);
    box.appendChild(title);
    box.appendChild(copy);
    box.appendChild(actions);

    panel.replaceChildren(box);
  }

  fields.forEach(function (field) {
    const input = document.getElementById("contact-" + field);
    if (!input) return;

    input.addEventListener("input", function () {
      if (field === "message") {
        const len = cleanText(input.value).length;
        const counter = document.getElementById("msg-count");
        if (counter) {
          counter.textContent = len + "/" + LIMITS.message.max;
          counter.className =
            "font-mono text-[10px] tracking-wide " +
            (len > 0 && len < LIMITS.message.min
              ? "text-red-700"
              : "text-[var(--color-muted)]");
        }
      }
      if (touched[field]) setError(field, validateField(field, input.value));
      const formError = document.getElementById("form-error");
      if (formError) formError.classList.add("hidden");
    });

    input.addEventListener("blur", function () {
      touched[field] = true;
      setError(field, validateField(field, input.value));
    });
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    /* Honeypot — bots often fill hidden fields */
    const honey = form.querySelector("[data-honeypot]");
    if (honey && String(honey.value || "").trim()) return;

    if (isRateLimited()) {
      showFormError(
        "Too many messages from this browser. Please try again in a few minutes.",
      );
      return;
    }

    const values = {};
    let firstInvalid = null;

    fields.forEach(function (f) {
      touched[f] = true;
      values[f] = document.getElementById("contact-" + f).value;
      const msg = validateField(f, values[f]);
      setError(f, msg);
      if (msg && !firstInvalid) firstInvalid = f;
    });

    if (firstInvalid) {
      showFormError("Please fix the highlighted fields and try again.");
      document.getElementById("contact-" + firstInvalid).focus();
      return;
    }

    const btn = document.getElementById("submit-btn");
    btn.disabled = true;
    btn.textContent = "Sending...";

    const name = cleanText(values.name);
    const email = cleanText(values.email);
    const subject = cleanText(values.subject);
    const message = cleanText(values.message);

    try {
      const controller = new AbortController();
      const timeout = setTimeout(function () {
        controller.abort();
      }, 20000);

      const response = await fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name,
          email: email,
          _subject: "[Portfolio] " + subject.slice(0, 100),
          purpose: subject,
          message: message,
          _template: "table",
          _captcha: "false",
          _honey: "",
        }),
        signal: controller.signal,
        credentials: "omit",
        /* FormSubmit identifies the site by the Referer header; the browser
           default policy sends only the origin, which is what it needs.
           'no-referrer' makes FormSubmit reject every message. */
      });

      clearTimeout(timeout);

      /* Do not render raw server messages in the page (XSS / phishing risk) */
      if (!response.ok) {
        throw new Error("send_failed");
      }

      const data = await response.json().catch(function () {
        return null;
      });
      if (data && data.success === "false") {
        /* Map known FormSubmit replies to our own safe text —
           never render raw server messages in the page */
        const serverMsg = String(data.message || "").toLowerCase();
        if (serverMsg.indexOf("activat") !== -1) {
          throw new Error("needs_activation");
        }
        throw new Error("send_failed");
      }

      recordSend();
      showSuccess();
    } catch (err) {
      let errorText =
        "Unable to send your message right now. Please try again, or email me directly.";
      if (err && err.name === "AbortError") {
        errorText =
          "The request timed out. Please check your connection and try again.";
      } else if (err && err.message === "needs_activation") {
        errorText =
          "The form is awaiting activation for this website — the site owner needs to click the activation link FormSubmit emailed them.";
      }
      showFormError(errorText);
      btn.disabled = false;
      btn.textContent = "Send to Gmail";
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = " →";
      btn.appendChild(arrow);
    }
  });
}

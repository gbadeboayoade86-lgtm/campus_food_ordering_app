/* ============================================================
   GLORIOUS APARTMENT — SCRIPT.JS
   Handles: nav scroll state, mobile menu, smooth scroll,
   scroll reveal, gallery lightbox, booking calculator + form
   validation, WhatsApp deep link, Paystack placeholder,
   back-to-top, page loader.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ----------------------------------------------------------
     0. PAGE LOADER
     Hide the loader once the page has painted.
     ---------------------------------------------------------- */
  const loader = document.getElementById("page-loader");
  window.addEventListener("load", () => {
    setTimeout(() => loader.classList.add("loaded"), 350);
  });

  /* ----------------------------------------------------------
     1. STICKY HEADER STATE
     ---------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
    toggleBackToTop();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ----------------------------------------------------------
     2. MOBILE HAMBURGER MENU
     ---------------------------------------------------------- */
  const hamburger = document.getElementById("hamburger");
  const mainNav = document.getElementById("mainNav");

  hamburger.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("mobile-open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the mobile menu whenever a nav link is tapped
  mainNav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("mobile-open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  /* ----------------------------------------------------------
     3. SCROLL REVEAL for section headers
     (single, restrained effect — not applied to every card)
     ---------------------------------------------------------- */
  document.querySelectorAll(".section-head, .about-content, .pricing-card")
    .forEach((el) => el.classList.add("reveal"));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ----------------------------------------------------------
     4. BACK TO TOP BUTTON
     ---------------------------------------------------------- */
  const backToTop = document.getElementById("backToTop");
  function toggleBackToTop() {
    backToTop.classList.toggle("visible", window.scrollY > 700);
  }
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ----------------------------------------------------------
     5. GALLERY LIGHTBOX
     ---------------------------------------------------------- */
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  let currentIndex = 0;

  function openLightbox(index) {
    const item = galleryItems[index];
    const img = item.querySelector("img");
    // Skip items whose placeholder image failed to load (no real photo yet)
    if (item.classList.contains("img-fallback")) return;

    currentIndex = index;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = item.dataset.caption || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showRelative(offset) {
    let next = currentIndex;
    for (let i = 0; i < galleryItems.length; i++) {
      next = (next + offset + galleryItems.length) % galleryItems.length;
      if (!galleryItems[next].classList.contains("img-fallback")) break;
    }
    openLightbox(next);
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index));
  });

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => showRelative(-1));
  document.getElementById("lightboxNext").addEventListener("click", () => showRelative(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showRelative(1);
    if (e.key === "ArrowLeft") showRelative(-1);
  });

  /* ----------------------------------------------------------
     6. BOOKING CALCULATOR
     Calculates nights between check-in/out and total price.
     ---------------------------------------------------------- */
  const RATE_PER_NIGHT = 100000; // ₦100,000 per full day/night

  const checkinInput = document.getElementById("checkin");
  const checkoutInput = document.getElementById("checkout");
  const summaryNights = document.getElementById("summaryNights");
  const summaryTotal = document.getElementById("summaryTotal");
  const summaryHint = document.getElementById("summaryHint");
  const payButton = document.getElementById("payButton");

  // Prevent selecting dates in the past
  const todayISO = new Date().toISOString().split("T")[0];
  checkinInput.setAttribute("min", todayISO);
  checkoutInput.setAttribute("min", todayISO);

  function formatNaira(amount) {
    return "₦" + amount.toLocaleString("en-NG");
  }

  let currentTotal = 0;

  function recalculate() {
    const inDate = checkinInput.value ? new Date(checkinInput.value) : null;
    const outDate = checkoutInput.value ? new Date(checkoutInput.value) : null;

    if (!inDate || !outDate) {
      summaryNights.textContent = "0";
      summaryTotal.textContent = formatNaira(0);
      summaryHint.textContent = "Choose your check-in and check-out dates to see your total.";
      payButton.disabled = true;
      currentTotal = 0;
      return;
    }

    const msPerNight = 1000 * 60 * 60 * 24;
    const nights = Math.round((outDate - inDate) / msPerNight);

    if (nights <= 0) {
      summaryNights.textContent = "0";
      summaryTotal.textContent = formatNaira(0);
      summaryHint.textContent = "Check-out date must be after your check-in date.";
      payButton.disabled = true;
      currentTotal = 0;
      return;
    }

    const total = nights * RATE_PER_NIGHT;
    currentTotal = total;

    summaryNights.textContent = String(nights);
    summaryTotal.textContent = formatNaira(total);
    summaryHint.textContent = `${nights} ${nights === 1 ? "night" : "nights"} at ${formatNaira(RATE_PER_NIGHT)} per night.`;
    payButton.disabled = false;
  }

  // Keep check-out's minimum one day after check-in
  checkinInput.addEventListener("change", () => {
    if (checkinInput.value) {
      const next = new Date(checkinInput.value);
      next.setDate(next.getDate() + 1);
      checkoutInput.setAttribute("min", next.toISOString().split("T")[0]);
    }
    recalculate();
  });
  checkoutInput.addEventListener("change", recalculate);

  /* ----------------------------------------------------------
     7. BOOKING FORM VALIDATION
     ---------------------------------------------------------- */
  const bookingForm = document.getElementById("bookingForm");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const closeSuccessBtn = document.getElementById("closeSuccess");
  const whatsappBookingLink = document.getElementById("whatsappBookingLink");

  const fieldValidators = {
    fullName: (v) => v.trim().length >= 3 || "Please enter your full name.",
    phone: (v) => /^[0-9+\s]{7,15}$/.test(v.trim()) || "Enter a valid phone number.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Enter a valid email address.",
    checkin: (v) => v !== "" || "Please choose a check-in date.",
    checkout: (v) => v !== "" || "Please choose a check-out date.",
    guests: (v) => (Number(v) >= 1 && Number(v) <= 10) || "Guests must be between 1 and 10.",
  };

  function validateField(name) {
    const input = document.getElementById(name);
    const errorEl = document.getElementById("err-" + name);
    const result = fieldValidators[name](input.value);

    if (result === true) {
      input.classList.remove("invalid");
      errorEl.textContent = "";
      return true;
    } else {
      input.classList.add("invalid");
      errorEl.textContent = result;
      return false;
    }
  }

  Object.keys(fieldValidators).forEach((name) => {
    const input = document.getElementById(name);
    input.addEventListener("blur", () => validateField(name));
  });

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const allValid = Object.keys(fieldValidators)
      .map(validateField)
      .every(Boolean);

    if (!allValid) return;

    if (currentTotal <= 0) {
      summaryHint.textContent = "Please choose valid dates before continuing.";
      return;
    }

    // Build a pre-filled WhatsApp message with the booking details
    const name = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const checkin = checkinInput.value;
    const checkout = checkoutInput.value;
    const guests = document.getElementById("guests").value;
    const request = document.getElementById("request").value.trim();

    const message =
      `Hello, I'd like to book Glorious Apartment.%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Phone: ${encodeURIComponent(phone)}%0A` +
      `Check-in: ${checkin}%0A` +
      `Check-out: ${checkout}%0A` +
      `Guests: ${guests}%0A` +
      `Total: ${encodeURIComponent(formatNaira(currentTotal))}` +
      (request ? `%0ARequest: ${encodeURIComponent(request)}` : "");

    whatsappBookingLink.href = `https://wa.me/2348103373785?text=${message}`;

    // In production this is where a real Paystack charge would be
    // initialized (see initializePaystackPayment below). For now we
    // show the booking confirmation message.
    showBookingSuccess();
  });

  function showBookingSuccess() {
    bookingSuccess.classList.add("open");
  }
  closeSuccessBtn.addEventListener("click", () => {
    bookingSuccess.classList.remove("open");
  });

  /* ----------------------------------------------------------
     8. PAYSTACK PLACEHOLDER INTEGRATION
     --------------------------------------------------------------
     HOW TO GO LIVE:
     1. Add the Paystack inline script to index.html, just before
        </body>:
          <script src="https://js.paystack.co/v1/inline.js"></script>
     2. Replace PAYSTACK_PUBLIC_KEY below with your real public key
        (this key is safe to expose in frontend code).
     3. NEVER put your Paystack SECRET key in this file, or in any
        file the browser can download — secret keys must only ever
        live on a server, used to verify payments after the fact.
     4. After PaystackPop confirms payment client-side, send the
        reference to your backend and verify it server-side with
        the secret key before marking the booking as confirmed.
     -------------------------------------------------------------- */
  const PAYSTACK_PUBLIC_KEY = "pk_test_replace_with_your_public_key";

  payButton.addEventListener("click", () => {
    if (currentTotal <= 0) return;

    const email = document.getElementById("email").value.trim();
    if (!validateField("email")) {
      document.getElementById("email").focus();
      return;
    }

    initializePaystackPayment(email, currentTotal);
  });

  function initializePaystackPayment(email, amountNaira) {
    // Guard: only run if the Paystack script has actually been added.
    if (typeof PaystackPop === "undefined") {
      alert(
        "Online payment isn't connected yet. Please use the " +
        "'Book instantly via WhatsApp' link below to confirm your " +
        "reservation, or contact us directly."
      );
      return;
    }

    const handler = PaystackPop.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email: email,
      amount: amountNaira * 100, // Paystack expects amount in kobo
      currency: "NGN",
      ref: "GA-" + Date.now(),
      callback: function (response) {
        // response.reference should be sent to your backend for
        // server-side verification before confirming the booking.
        showBookingSuccess();
      },
      onClose: function () {
        // Payment window closed by the guest — no action needed.
      },
    });

    handler.openIframe();
  }

  /* ----------------------------------------------------------
     9. FOOTER YEAR
     ---------------------------------------------------------- */
  document.getElementById("year").textContent = new Date().getFullYear();

});
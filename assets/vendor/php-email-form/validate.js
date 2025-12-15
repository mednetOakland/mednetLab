(function () {
  "use strict";

  let forms = document.querySelectorAll('.php-email-form');

  forms.forEach(function (e) {
    e.addEventListener('submit', function (event) {
      event.preventDefault();

      let thisForm = this;
      let action = thisForm.getAttribute('action');
      let recaptcha = thisForm.getAttribute('data-recaptcha-site-key');

      if (!action) {
        displayError(thisForm, 'The form action property is not set!');
        return;
      }

      // Show loader, hide messages
      thisForm.querySelector('.loading').classList.add('d-block');
      thisForm.querySelector('.error-message').classList.remove('d-block');
      thisForm.querySelector('.sent-message').classList.remove('d-block');

      let formData = new FormData(thisForm);

      if (recaptcha) {
        if (typeof grecaptcha !== "undefined") {
          grecaptcha.ready(function () {
            try {
              grecaptcha.execute(recaptcha, { action: 'php_email_form_submit' })
                .then(token => {
                  formData.set('recaptcha-response', token);
                  php_email_form_submit(thisForm, action, formData);
                });
            } catch (error) {
              displayError(thisForm, error.message || error);
            }
          });
        } else {
          displayError(thisForm, 'The reCaptcha javascript API url is not loaded!');
        }
      } else {
        php_email_form_submit(thisForm, action, formData);
      }
    });
  });

  function php_email_form_submit(thisForm, action, formData) {
    fetch(action, {
      method: 'POST',
      body: formData,
      headers: { 'X-Requested-With': 'XMLHttpRequest' }
    })
      .then(response => {
        if (response.ok) {
          return response.text();
        }
        throw new Error(`${response.status} ${response.statusText}`);
      })
      .then(data => {
        thisForm.querySelector('.loading').classList.remove('d-block');

        if (data.toLowerCase().includes('success')) {
          let successMsg = thisForm.querySelector('.sent-message');
          successMsg.classList.add('d-block');

          thisForm.reset();

          // ✅ Hide success message after 3 seconds
          setTimeout(() => {
            successMsg.classList.remove('d-block');
          }, 3000);

        } else {
          throw new Error(data);
        }
      })
      .catch(error => {
        displayError(thisForm, error.message || error);
      });
  }

  function displayError(thisForm, error) {
    let errorMsg = thisForm.querySelector('.error-message');

    thisForm.querySelector('.loading').classList.remove('d-block');
    errorMsg.innerHTML = error;
    errorMsg.classList.add('d-block');

    // ✅ Hide error message after 5 seconds
    setTimeout(() => {
      errorMsg.classList.remove('d-block');
    }, 5000);
  }

})();

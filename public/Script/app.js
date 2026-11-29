// my own javascript for the site
// it's inside an IIFE so the variables don't mix with other scripts
(function () {

  function Start() {
    console.log("CertTrack app started");

    // delete confirmation
    // finds every delete button and asks "are you sure?" before deleting
    let deleteButtons = document.querySelectorAll('.btn-delete');

    for (let button of deleteButtons) {
      button.addEventListener('click', (event) => {
        if (!confirm("Are you sure you want to delete this certification? This cannot be undone.")) {
          event.preventDefault();   // they pressed Cancel, so don't delete
        }
      });
    }
  }

  // run Start() when the page loads
  window.addEventListener('load', Start);

})();
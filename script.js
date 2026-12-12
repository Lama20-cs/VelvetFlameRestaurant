// Validate the guest rating form fields before submitting
function validateRatingForm() {
  // Get values from the rating form inputs
  var nameValue = document.forms["ratingForm"].guestName.value;
  var emailValue = document.forms["ratingForm"].guestEmail.value;
  var ratingValue = document.forms["ratingForm"].starRating.value;

  // Alert and stop if full name is empty
  if (nameValue == "") {
    alert("Name field cannot be empty.");
    return false;
  }

  // Alert and stop if email is empty
  if (emailValue == "") {
    alert("Email field cannot be empty.");
    return false;
  }

  // Confirm successful submission to the user
  alert("Thank you, " + nameValue + "! Your " + ratingValue + "-star rating has been submitted.");
  return true;
}

// Validate the order and reservation form fields before submitting
function validateOrderForm() {
  // Get values from the order form inputs
  var nameValue = document.forms["orderForm"].custName.value;
  var emailValue = document.forms["orderForm"].custEmail.value;
  var phoneValue = document.forms["orderForm"].custPhone.value;

  // Alert and stop if full name is empty
  if (nameValue == "") {
    alert("Name field cannot be empty.");
    return false;
  }

  // Alert and stop if email is empty
  if (emailValue == "") {
    alert("Email field cannot be empty.");
    return false;
  }

  // Alert and stop if phone number is empty
  if (phoneValue == "") {
    alert("Phone number cannot be empty.");
    return false;
  }

  // Confirm successful order or reservation to the user
  alert("Thank you, " + nameValue + "! Your order/reservation has been received.");
  return true;
}
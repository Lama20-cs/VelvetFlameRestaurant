function validateRatingForm() {
  var nameValue = document.forms["ratingForm"].guestName.value;
  var emailValue = document.forms["ratingForm"].guestEmail.value;
  var ratingValue = document.forms["ratingForm"].starRating.value;

  if (nameValue == "") {
    alert("Name field cannot be empty.");
    return false;
  }

  if (emailValue == "") {
    alert("Email field cannot be empty.");
    return false;
  }

  alert("Thank you, " + nameValue + "! Your " + ratingValue + "-star rating has been submitted.");
  return true;
}

function validateOrderForm() {
  var nameValue = document.forms["orderForm"].custName.value;
  var emailValue = document.forms["orderForm"].custEmail.value;
  var phoneValue = document.forms["orderForm"].custPhone.value;

  if (nameValue == "") {
    alert("Name field cannot be empty.");
    return false;
  }

  if (emailValue == "") {
    alert("Email field cannot be empty.");
    return false;
  }

  if (phoneValue == "") {
    alert("Phone number cannot be empty.");
    return false;
  }

  alert("Thank you, " + nameValue + "! Your order/reservation has been received.");
  return true;
}

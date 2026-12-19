export  const CheckoutLocators = {
    checkoutTitle : {role : 'testid' , name : 'title'},
    firstNameInput : { role : 'textbox', name : 'First Name' },
    lastNameInput : { role : 'textbox', name : 'Last Name' },
    postalCodeInput : { role : 'textbox', name : 'Zip/Postal Code' },
    continueButton : { role : 'button', name : 'Continue' },
    cancelButton : { role : 'button', name : 'Cancel' },
    errorMessage: { role: 'alert', hasText: /error/i },
} as const;
export const ERRORS = {
    required: 'This field is required.',
    choiceRequired: 'Make a choice.',
    invalidEmail: 'Enter a valid email address.',
    invalidPhone: 'Enter a valid phone number.',
    invalidDate: 'Choose a valid date.',
    dateInPast: 'Choose a date in the future.',
    tooShort: 'Use at least {minLength} characters.',
    tooLong: 'Use at most {maxLength} characters.',
    offline: 'There is no internet connection, so your message was not sent. Check your connection and try again.',
    submitFailed: 'Something went wrong, so your message was not sent. Please try again.',
} as const;

import validator from "validator";

type FormDetails = {
  name?: string;
  email: string;
  password: string;
};

export function validateFormData(formDetails: FormDetails) {
  let isError = false;
  let errorIn = "";
  //const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  // if not using any library..

  if (formDetails.name && formDetails.name.length < 3) {
    isError = true;
    errorIn = "name";
    return { isError, errorIn };
  }
  if (!validator.isEmail(formDetails.email)) {
    isError = true;
    errorIn = "email";
    return { isError, errorIn };
  }
  if (formDetails.password.length < 6) {
    isError = true;
    errorIn = "password";
    return { isError, errorIn };
  }
  return { isError, errorIn };
}

import type { StudentFormData } from "../types/Student";
import { parsePhoneNumberFromString } from "libphonenumber-js";

export type FormErrors = Partial<
  Record<keyof StudentFormData, string>
>;

export const validateStudent = (
  data: StudentFormData
): FormErrors => {
  const errors: FormErrors = {};

  // Student ID validation
  if (!data.studentId.trim()) {
    errors.studentId = "Student ID is required";
  } else if (!/^[A-Za-z0-9-]+$/.test(data.studentId.trim())) {
    errors.studentId =
      "Student ID can contain only letters, numbers and hyphens";
  }

  // Full name validation
  const nameRegex = /^[\p{L}]+(?:[ '\u2019-][\p{L}]+)*$/u;

  if (!data.fullName.trim()) {
    errors.fullName = "Full name is required";
  } else if (!nameRegex.test(data.fullName.trim())) {
    errors.fullName =
      "Name can contain only letters and spaces";
  } else if (data.fullName.trim().replace(/\s/g, "").length < 3) {
    errors.fullName = "Name must contain at least 3 letters";
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email =
      "Enter a valid email address containing @";
  }

  // International phone number validation
  if (!data.phone.trim()) {
    errors.phone = "Phone number is required";
  } else {
    try {
      const phoneNumber = parsePhoneNumberFromString(
        data.phone.trim()
      );

      if (!phoneNumber) {
        errors.phone =
          "Enter a valid international phone number with country code";
      } else if (!phoneNumber.isValid()) {
        errors.phone =
          "Invalid phone number for the selected country code";
      }
    } catch {
      errors.phone = "Enter a valid international phone number";
    }
  }

  // Gender validation
  if (!["Male", "Female", "Other"].includes(data.gender)) {
    errors.gender = "Please select a valid gender";
  }

  // Date of birth validation
  if (!data.dateOfBirth) {
    errors.dateOfBirth = "Date of birth is required";
  } else {
    const dob = new Date(`${data.dateOfBirth}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(dob.getTime())) {
      errors.dateOfBirth = "Enter a valid date";
    } else if (dob >= today) {
      errors.dateOfBirth =
        "Date of birth must be in the past";
    }
  }

  // Course validation
  const validCourses = [
    "Software Engineering",
    "Computer Science",
    "Information Technology",
    "Computer Engineering",
    "Data Science",
    "Business Management",
  ];

  if (!validCourses.includes(data.course)) {
    errors.course = "Please select a valid course";
  }

  // Address validation
  if (!data.address.trim()) {
    errors.address = "Address is required";
  } else if (data.address.trim().length < 5) {
    errors.address =
      "Address must contain at least 5 characters";
  }

  return errors;
};

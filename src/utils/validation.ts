import type { StudentFormData } from "../types/Student";
import { parsePhoneNumberFromString } from "libphonenumber-js";

export type FormErrors = Partial<Record<keyof StudentFormData, string>>;

export const validateStudent = (data: StudentFormData): FormErrors => {
  const errors: FormErrors = {};

  if (!data.studentId.trim()) {
    errors.studentId = "Student ID is required";
  } else if (!/^[A-Za-z0-9-]+$/.test(data.studentId.trim())) {
    errors.studentId = "Use only letters, numbers and hyphens";
  }

  // Accept letters (including accented/Unicode letters) and spaces only.
  const nameRegex = /^[\p{L}\p{M}]+(?:\s+[\p{L}\p{M}]+)*$/u;
  if (!data.fullName.trim()) {
    errors.fullName = "Full name is required";
  } else if (!nameRegex.test(data.fullName.trim())) {
    errors.fullName = "Name can contain letters and spaces only";
  } else if (data.fullName.trim().replace(/\s/g, "").length < 3) {
    errors.fullName = "Name must contain at least 3 letters";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim()) {
    errors.email = "Email address is required";
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (!data.phone.trim()) {
    errors.phone = "Phone number is required";
  } else {
    const phoneNumber = parsePhoneNumberFromString(data.phone.trim());
    if (!phoneNumber || !phoneNumber.isValid()) {
      errors.phone = "Enter a valid international number, including country code (e.g. +94)";
    }
  }

  if (!["Male", "Female", "Other"].includes(data.gender)) {
    errors.gender = "Please select a gender";
  }

  if (!data.dateOfBirth) {
    errors.dateOfBirth = "Date of birth is required";
  } else {
    const dob = new Date(`${data.dateOfBirth}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(dob.getTime())) errors.dateOfBirth = "Enter a valid date";
    else if (dob >= today) errors.dateOfBirth = "Date of birth must be in the past";
  }

  const validCourses = [
    "Software Engineering", "Computer Science", "Information Technology",
    "Computer Engineering", "Data Science", "Business Management",
  ];
  if (!validCourses.includes(data.course)) errors.course = "Please select a valid course";

  if (!data.address.trim()) errors.address = "Address is required";
  else if (data.address.trim().length < 5) errors.address = "Address must contain at least 5 characters";

  return errors;
};

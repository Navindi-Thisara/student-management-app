import { useState } from "react";
import { X, UserPlus } from "lucide-react";
import type {
  Student,
  StudentFormData,
} from "../types/Student";
import {
  validateStudent,
  type FormErrors,
} from "../utils/validation";

interface StudentFormProps {
  initialStudent?: Student | null;
  students: Student[];
  onSubmit: (data: StudentFormData) => void;
  onCancel: () => void;
}

const emptyForm: StudentFormData = {
  studentId: "",
  fullName: "",
  email: "",
  phone: "",
  gender: "",
  dateOfBirth: "",
  course: "",
  address: "",
};

const StudentForm = ({
  initialStudent,
  students,
  onSubmit,
  onCancel,
}: StudentFormProps) => {
  const [formData, setFormData] = useState<StudentFormData>(
    initialStudent
      ? {
          studentId: initialStudent.studentId,
          fullName: initialStudent.fullName,
          email: initialStudent.email,
          phone: initialStudent.phone,
          gender: initialStudent.gender,
          dateOfBirth: initialStudent.dateOfBirth,
          course: initialStudent.course,
          address: initialStudent.address,
        }
      : emptyForm
  );

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateStudent(formData);

    const duplicateStudentId = students.some(
      (student) =>
        student.studentId.toLowerCase() ===
          formData.studentId.trim().toLowerCase() &&
        student.id !== initialStudent?.id
    );

    const duplicateEmail = students.some(
      (student) =>
        student.email.toLowerCase() ===
          formData.email.trim().toLowerCase() &&
        student.id !== initialStudent?.id
    );

    if (duplicateStudentId) {
      validationErrors.studentId = "Student ID already exists";
    }

    if (duplicateEmail) {
      validationErrors.email = "Email already exists";
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmit({
      ...formData,
      studentId: formData.studentId.trim(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
    });
  };

  return (
    <div className="modal-overlay" onMouseDown={onCancel}>
      <div
        className="student-modal"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-title">
            <div className="modal-icon">
              <UserPlus size={22} />
            </div>

            <div>
              <h2>
                {initialStudent ? "Edit Student" : "Register New Student"}
              </h2>
              <p>
                {initialStudent
                  ? "Update student information"
                  : "Enter student details to register"}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onCancel}
            aria-label="Close form"
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="studentId">Student ID *</label>
              <input
                id="studentId"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                placeholder="e.g. STU001"
              />
              {errors.studentId && (
                <span className="error-text">{errors.studentId}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter full name"
              />
              {errors.fullName && (
                <span className="error-text">{errors.fullName}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student@example.com"
              />
              {errors.email && (
                <span className="error-text">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>

            <input
                id="phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+94 77 123 4567"
            />

            <small className="input-hint">
                Include your international country code (e.g. +94).
            </small>

            {errors.phone && (
                <span className="error-text">{errors.phone}</span>
            )}
            </div>

            <div className="form-group">
              <label htmlFor="gender">Gender *</label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && (
                <span className="error-text">{errors.gender}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="dateOfBirth">Date of Birth *</label>
              <input
                id="dateOfBirth"
                type="date"
                name="dateOfBirth"
                max={new Date().toISOString().split("T")[0]}
                value={formData.dateOfBirth}
                onChange={handleChange}
              />
              {errors.dateOfBirth && (
                <span className="error-text">{errors.dateOfBirth}</span>
              )}
            </div>

            <div className="form-group full-width">
              <label htmlFor="course">Course / Degree *</label>
              <select
                id="course"
                name="course"
                value={formData.course}
                onChange={handleChange}
              >
                <option value="">Select course</option>
                <option value="Software Engineering">
                  Software Engineering
                </option>
                <option value="Computer Science">
                  Computer Science
                </option>
                <option value="Information Technology">
                  Information Technology
                </option>
                <option value="Computer Engineering">
                  Computer Engineering
                </option>
                <option value="Data Science">Data Science</option>
                <option value="Business Management">
                  Business Management
                </option>
              </select>
              {errors.course && (
                <span className="error-text">{errors.course}</span>
              )}
            </div>

            <div className="form-group full-width">
              <label htmlFor="address">Address *</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter residential address"
                rows={3}
              />
              {errors.address && (
                <span className="error-text">{errors.address}</span>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>

            <button type="submit" className="btn-primary">
              {initialStudent ? "Save Changes" : "Register Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;

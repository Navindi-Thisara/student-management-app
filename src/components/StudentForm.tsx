import { useEffect, useState } from "react";
import { X, UserPlus, GraduationCap, UserRound, Mail, Phone, CalendarDays, MapPin, Hash } from "lucide-react";
import type { Student, StudentFormData } from "../types/Student";
import { validateStudent, type FormErrors } from "../utils/validation";

interface StudentFormProps {
  initialStudent?: Student | null;
  students: Student[];
  onSubmit: (data: StudentFormData) => void;
  onCancel: () => void;
}

const emptyForm: StudentFormData = {
  studentId: "", fullName: "", email: "", phone: "",
  gender: "", dateOfBirth: "", course: "", address: "",
};

const StudentForm = ({ initialStudent, students, onSubmit, onCancel }: StudentFormProps) => {
  const [formData, setFormData] = useState<StudentFormData>(
    initialStudent ? {
      studentId: initialStudent.studentId,
      fullName: initialStudent.fullName,
      email: initialStudent.email,
      phone: initialStudent.phone,
      gender: initialStudent.gender,
      dateOfBirth: initialStudent.dateOfBirth,
      course: initialStudent.course,
      address: initialStudent.address,
    } : emptyForm
  );
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [onCancel]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateStudent(formData);

    const duplicateStudentId = students.some((student) =>
      student.studentId.toLowerCase() === formData.studentId.trim().toLowerCase()
      && student.id !== initialStudent?.id
    );
    const duplicateEmail = students.some((student) =>
      student.email.toLowerCase() === formData.email.trim().toLowerCase()
      && student.id !== initialStudent?.id
    );

    if (duplicateStudentId) validationErrors.studentId = "This student ID is already registered";
    if (duplicateEmail) validationErrors.email = "This email address is already registered";

    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) return;

    onSubmit({
      ...formData,
      studentId: formData.studentId.trim(),
      fullName: formData.fullName.trim().replace(/\s+/g, " "),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
    });
  };

  return (
    <div className="modal-overlay" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onCancel();
    }}>
      <section className="student-modal" role="dialog" aria-modal="true" aria-labelledby="student-form-title">
        <div className="modal-header">
          <div className="modal-title">
            <div className="modal-icon"><UserPlus size={22} /></div>
            <div>
              <span className="modal-kicker">{initialStudent ? "STUDENT RECORD" : "NEW ENROLLMENT"}</span>
              <h2 id="student-form-title">{initialStudent ? "Edit student details" : "Register a student"}</h2>
              <p>{initialStudent ? "Make changes to the student's information." : "Complete the form below to add a student to your directory."}</p>
            </div>
          </div>
          <button type="button" className="close-button icon-button" onClick={onCancel} aria-label="Close form"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-section-label"><span>01</span> Personal information</div>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="studentId"><Hash size={13} /> Student ID <em>*</em></label>
              <input id="studentId" name="studentId" value={formData.studentId} onChange={handleChange} placeholder="e.g. STU001" aria-invalid={!!errors.studentId} />
              {errors.studentId && <span className="error-text">{errors.studentId}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="fullName"><UserRound size={13} /> Full name <em>*</em></label>
              <input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Enter student's full name" aria-invalid={!!errors.fullName} />
              {errors.fullName && <span className="error-text">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email"><Mail size={13} /> Email address <em>*</em></label>
              <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="student@example.com" aria-invalid={!!errors.email} />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone"><Phone size={13} /> Phone number <em>*</em></label>
              <input id="phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+94 77 123 4567" aria-invalid={!!errors.phone} />
              <small className="input-hint">Include country code, e.g. +94 for Sri Lanka.</small>
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="gender"><UserRound size={13} /> Gender <em>*</em></label>
              <select id="gender" name="gender" value={formData.gender} onChange={handleChange} aria-invalid={!!errors.gender}>
                <option value="">Select gender</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && <span className="error-text">{errors.gender}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="dateOfBirth"><CalendarDays size={13} /> Date of birth <em>*</em></label>
              <input id="dateOfBirth" type="date" name="dateOfBirth" max={new Date().toISOString().split("T")[0]} value={formData.dateOfBirth} onChange={handleChange} aria-invalid={!!errors.dateOfBirth} />
              {errors.dateOfBirth && <span className="error-text">{errors.dateOfBirth}</span>}
            </div>
          </div>

          <div className="form-section-label form-section-spaced"><span>02</span> Academic & address details</div>
          <div className="form-grid">
            <div className="form-group full-width">
              <label htmlFor="course"><GraduationCap size={13} /> Course / degree <em>*</em></label>
              <select id="course" name="course" value={formData.course} onChange={handleChange} aria-invalid={!!errors.course}>
                <option value="">Choose an academic programme</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Computer Engineering">Computer Engineering</option>
                <option value="Data Science">Data Science</option>
                <option value="Business Management">Business Management</option>
              </select>
              {errors.course && <span className="error-text">{errors.course}</span>}
            </div>
            <div className="form-group full-width">
              <label htmlFor="address"><MapPin size={13} /> Residential address <em>*</em></label>
              <textarea id="address" name="address" value={formData.address} onChange={handleChange} placeholder="Enter the student's residential address" rows={3} aria-invalid={!!errors.address} />
              {errors.address && <span className="error-text">{errors.address}</span>}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
            <button type="submit" className="btn-primary"><UserPlus size={16} /> {initialStudent ? "Save changes" : "Register student"}</button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default StudentForm;

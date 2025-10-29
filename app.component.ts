import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import Swal from 'sweetalert2';

// Custom validator for age
export function ageValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const birthDate = new Date(control.value);
    const age = new Date().getFullYear() - birthDate.getFullYear();
    return age >= 18 ? null : { underage: true };
  };
}

interface Student {
  name: string;
  email: string;
  dob: number | null;
  phone: string;
  standard: string | null;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  StudentForm: FormGroup;
  studentRecords: Student[] = [];

  constructor(private fb: FormBuilder) {
    this.StudentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      dob: [null, [Validators.required, ageValidator()]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      standard: ['', Validators.required]
    });
  }

    showSuccessAlert() {
      Swal.fire({
        title: 'Success!',
        text: 'Student Record added Successfully.',
        icon: 'success',
        confirmButtonText: 'OK'
      });
    }
    
    showErrorAlert(){
      Swal.fire({
        title: 'Error',
        text: 'An error Occurred.',
        icon: 'error',
        confirmButtonText: 'OK'
      });
    }

  ngOnInit(): void {}

  // Custom function to calculate age
  getAge(dob: number | string | null): number {
    if (!dob) return 0;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  // Function to submit form data
  onSubmit(): void {
    if (this.StudentForm.valid) {
      this.studentRecords.push({...this.StudentForm.value });
      this.showSuccessAlert();
      this.onReset();
    } else {
      this.showErrorAlert();
    }
  }

  // Function to reset the form
  onReset(): void {
    this.StudentForm.reset();
  }

  // Function to clear student records
  onClear(): void {
    this.studentRecords = [];
  }

  // Function to edit the first student record
  onEdit(): void {
    if (this.studentRecords.length > 0) {
      this.StudentForm.setValue({ ...this.studentRecords[0] });
      this.studentRecords.splice(0, 1);
    } else {
      alert('No records to edit.');
    }
  }
}

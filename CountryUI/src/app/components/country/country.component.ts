import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CountryService } from '../../services/country.service';
import { PaymentService } from '../../services/payment.service';
import { Country } from '../../Models/country';

declare var Razorpay: any;

@Component({
  selector: 'app-country',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './country.component.html',
  styleUrl: './country.component.css'
})
export class CountryComponent implements OnInit {

  countries: Country[] = [];

  country: Country = {
    countryId: 0,
    countryName: '',
    countryCode: '',
    capital: '',
    currency: '',
    population: 0,
    isActive: true,
    createdDate: new Date().toISOString()
  };

  isEdit = false;

  constructor(
    private countryService: CountryService,
    private paymentService: PaymentService
  ) { }

  ngOnInit(): void {
    this.loadCountries();
  }

  loadCountries() {
    this.countryService.getCountries().subscribe(data => {
      this.countries = data;
    });
  }

  editCountry(item: Country) {
    this.country = { ...item };
    this.isEdit = true;
  }

  clearForm() {
    this.country = {
      countryId: 0,
      countryName: '',
      countryCode: '',
      capital: '',
      currency: '',
      population: 0,
      isActive: true,
      createdDate: new Date().toISOString()
    };

    this.isEdit = false;
  }

  addCountry() {

    console.log("Sending Data:", this.country);

    this.countryService.addCountry(this.country).subscribe({
      next: (res) => {
        console.log("Success:", res);
        alert('Country Added Successfully');
        this.loadCountries();
        this.clearForm();
      },
      error: (err) => {
        console.log(err);
        alert('Failed to Add Country');
      }
    });

  }

  updateCountry() {

    this.countryService.updateCountry(this.country).subscribe({
      next: () => {
        alert('Country Updated Successfully');
        this.loadCountries();
        this.clearForm();
      },
      error: (err) => {
        console.log(err);
        alert('Failed to Update Country');
      }
    });

  }

  deleteCountry(id: number) {

    if (!confirm('Are you sure you want to delete this country?')) {
      return;
    }

    this.countryService.deleteCountry(id).subscribe({
      next: () => {
        alert('Country Deleted Successfully');
        this.loadCountries();
      },
      error: (err) => {
        console.log(err);
        alert('Failed to Delete Country');
      }
    });

  }

  payNow(country: Country) {

  console.log(country);

  this.paymentService.createOrder(500).subscribe({

    next: (order: any) => {

      const options = {

        key: order.key,

        amount: order.amount,

        currency: "INR",

        name: "Country Management",

        description: "Payment for " + country.countryName,

        order_id: order.orderId,

        handler: (response: any) => {

          console.log(response);

          console.log("Country Id :", country.countryId);

          alert("Payment Successful for " + country.countryName);

        }

      };

      const rzp = new Razorpay(options);

      rzp.open();

    }

  });

}

}
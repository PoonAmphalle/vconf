package com.vconf.backend.model;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;


@Entity
@Data
public class Registration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

     @NotBlank(message = "Company Name is required")
    private String companyName;

    @NotBlank(message = "Address Line 1 is required")
    private String address1;

    private String address2;

    @NotBlank(message = "City is required")
    private String city;

    @NotBlank(message = "State is required")
    private String state;

    @Pattern(
        regexp = "^[0-9]{6}$",
        message = "PIN must be 6 digits"
    )
    private String pin;

    @NotBlank(message = "Company Type is required")
    private String companyType;

    @NotBlank(message = "Authorised Person is required")
    private String authorisedPerson;

    @NotBlank(message = "Designation is required")
    private String designation;

    @Pattern(
        regexp = "^[0-9]{10}$",
        message = "Cell Number must be 10 digits"
    )
    private String cellNo;

    @NotBlank(message = "Company ST No is required")
    private String companySTNo;

    @NotBlank(message = "VAT Reg No is required")
    private String vatRegNo;

    private String email;
    private String username;
    private String password;

    // public String getEmail() {
    // return email;

}

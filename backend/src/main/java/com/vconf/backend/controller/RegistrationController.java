package com.vconf.backend.controller;
import com.vconf.backend.model.Registration;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import com.vconf.backend.repository.RegistrationRepository;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class RegistrationController {

     private final RegistrationRepository registrationRepository;

    public RegistrationController(RegistrationRepository registrationRepository) {
        this.registrationRepository = registrationRepository;
    }
     @PostMapping("/register")
    public String register(@Valid @RequestBody Registration registration) {
    registrationRepository.save(registration);
    System.out.println(registration);
    
        return "Registration Successful";
    }
}

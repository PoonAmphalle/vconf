package com.vconf.backend.controller;
import com.vconf.backend.model.Registration;
import com.vconf.backend.service.RegistrationService;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;


@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class RegistrationController {
private final RegistrationService registrationService;
public RegistrationController(RegistrationService registrationService) {
    this.registrationService = registrationService;
}
     @PostMapping("/register")
    public String register(@Valid @RequestBody Registration registration) {
    
        return registrationService.register(registration);
    }
}

package com.vconf.backend.service;
import org.springframework.stereotype.Service;
import com.vconf.backend.repository.RegistrationRepository;
import com.vconf.backend.model.Registration;
import java.util.UUID;
import com.vconf.backend.service.EmailService;

@Service
public class RegistrationService {
    private final RegistrationRepository registrationRepository;
        private final EmailService emailService;

    public RegistrationService(RegistrationRepository registrationRepository , EmailService emailService) {
        this.registrationRepository = registrationRepository;
        this.emailService = emailService;
    }
    public String register(Registration registration) {
        

        String username = generateUsername();
    String password = generatePassword();

    registration.setUsername(username);
    registration.setPassword(password);

    registrationRepository.save(registration);
    emailService.sendCredentials(
        registration.getEmail(),
        username,
        password
);

   return "Registration Successful. Login credentials have been sent to the registered email.";
    }
      private String generateUsername() {
        return "USR" + (int)(Math.random() * 10000);
    }

    private String generatePassword() {
        return UUID.randomUUID().toString().substring(0, 8);
    }

}

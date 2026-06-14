package com.vconf.backend.service;

import org.springframework.stereotype.Service;
import com.vconf.backend.model.SignOnRequest;
import com.vconf.backend.repository.RegistrationRepository;
import java.util.Optional;
import com.vconf.backend.model.Registration;
import com.vconf.backend.security.JwtUtil;

@Service
public class SignOnService {
    private final JwtUtil jwtUtil;
    private final RegistrationRepository registrationRepository;

public SignOnService(RegistrationRepository registrationRepository, JwtUtil jwtUtil) {
    this.registrationRepository = registrationRepository;
    this.jwtUtil = jwtUtil;
}
     public String signOn(SignOnRequest signOnRequest) {
     System.out.println("Username received from frontend: [" + signOnRequest.getUsername() + "]");
     System.out.println("Length: " + signOnRequest.getUsername().length());
        System.out.println("All users in DB:");

registrationRepository.findAll()
     .forEach(u -> {
        System.out.println("DB Username: [" + u.getUsername() + "]");

        if (u.getUsername() != null) {
            System.out.println("DB Length: " + u.getUsername().length());
        } else {
            System.out.println("DB Username is NULL ⚠️");
        }
    });
       Optional<Registration> user =
    registrationRepository.findByUsername(
        signOnRequest.getUsername()
    );
    System.out.println("User found? " + user.isPresent());
        if (user.isEmpty()) {
    return "User Not Found";
}

        Registration dbUser = user.get();

        System.out.println("DB Password = [" + dbUser.getPassword() + "]");
System.out.println("Entered Password = [" + signOnRequest.getPassword() + "]");

// (temporary password check - later we improve)
if (!dbUser.getPassword().equals(signOnRequest.getPassword())) {
    return "Invalid Password";
}

// generate JWT token
String token = jwtUtil.generateToken(dbUser.getAuthorisedPerson());

return token;
        
     }
    
}

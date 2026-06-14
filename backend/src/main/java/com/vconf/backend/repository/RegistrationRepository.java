package com.vconf.backend.repository;

import com.vconf.backend.model.Registration;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface RegistrationRepository 
  extends JpaRepository<Registration, Long>{
    
Optional<Registration> findByUsername(String username);
}

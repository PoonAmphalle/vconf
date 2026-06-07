package com.vconf.backend.repository;

import com.vconf.backend.model.Registration;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RegistrationRepository 
  extends JpaRepository<Registration, Long>{
    
}

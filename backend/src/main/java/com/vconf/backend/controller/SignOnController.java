package com.vconf.backend.controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.vconf.backend.model.SignOnRequest;
import com.vconf.backend.service.SignOnService;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.CrossOrigin;


@RestController
@RequestMapping("/api") 
@CrossOrigin(origins = "http://localhost:5173")
public class SignOnController {
     private final SignOnService signOnService;
        public SignOnController(SignOnService signOnService) {
    this.signOnService = signOnService;
       }
       @PostMapping("/signon")
    public String signOn( @RequestBody SignOnRequest signOnRequest) {
      
         return signOnService.signOn(signOnRequest);
}
        
   
}

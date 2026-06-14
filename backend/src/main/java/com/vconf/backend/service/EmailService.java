package com.vconf.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendCredentials(String toEmail,
                                String username,
                                String password) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(toEmail);
        message.setSubject("Your Account Credentials");

        message.setText(
                "Welcome!\n\n" +
                "Username: " + username + "\n" +
                "Password: " + password + "\n\n" +
                "Please change your password after login."
        );

        mailSender.send(message);
    }
}
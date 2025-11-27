package com.academic.erp.alumniregistration.service;

import com.academic.erp.alumniregistration.dto.GoogleAuthResponse;
import com.academic.erp.alumniregistration.exception.InvalidCredentialsException;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.jackson2.JacksonFactory;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.security.GeneralSecurityException;
import java.util.Collections;

@Service
@Slf4j
public class GoogleAuthService {

    private final GoogleIdTokenVerifier verifier;

    public GoogleAuthService(@Value("${google.client-id}") String clientId)
            throws GeneralSecurityException, IOException {
        this.verifier = new GoogleIdTokenVerifier.Builder(new NetHttpTransport(), JacksonFactory.getDefaultInstance())
                .setAudience(Collections.singletonList(clientId))
                .build();
    }

    public GoogleAuthResponse verifyToken(String token) {
        try {
            GoogleIdToken idToken = verifier.verify(token);
            log.info("Verifying token with expected Client ID: {}", verifier.getAudience());
            if (idToken == null) {
                log.error("Token verification returned null. Token might be invalid or audience mismatch.");
                throw new InvalidCredentialsException("Unable to verify Google token.");
            }
            GoogleIdToken.Payload payload = idToken.getPayload();
            log.info("Token verified. Audience: {}, Email: {}", payload.getAudience(), payload.getEmail());
            boolean emailVerified = Boolean.TRUE.equals(payload.getEmailVerified());
            if (!emailVerified || payload.getEmail() == null) {
                throw new InvalidCredentialsException("Google account email is not verified.");
            }

            String email = payload.getEmail();
            String givenName = (String) payload.get("given_name");
            String familyName = (String) payload.get("family_name");
            String pictureUrl = (String) payload.get("picture");

            return new GoogleAuthResponse(email, givenName, familyName, pictureUrl);
        } catch (GeneralSecurityException | IOException e) {
            log.error("Failed to verify Google token", e);
            throw new InvalidCredentialsException("Google token verification failed.");
        }
    }
}

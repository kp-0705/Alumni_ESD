package com.academic.erp.alumniregistration.service;

import com.academic.erp.alumniregistration.config.OAuth2Properties;
import com.academic.erp.alumniregistration.dto.GoogleTokenInfo;
import com.academic.erp.alumniregistration.dto.GoogleTokenResponse;
import com.academic.erp.alumniregistration.exception.InvalidCredentialsException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

/**
 * Token Service
 * Handles OAuth2 token exchange and validation with Google
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class TokenService {

    private final OAuth2Properties oauth2Properties;
    private final RestTemplate restTemplate = new RestTemplate();

    /**
     * Exchange authorization code for tokens
     * Makes a server-side request to Google's token endpoint
     */
    public GoogleTokenResponse exchangeCodeForTokens(String code) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

            MultiValueMap<String, String> requestBody = new LinkedMultiValueMap<>();
            requestBody.add("code", code);
            requestBody.add("client_id", oauth2Properties.getClientId());
            requestBody.add("client_secret", oauth2Properties.getClientSecret());
            requestBody.add("redirect_uri", oauth2Properties.getRedirectUri());
            requestBody.add("grant_type", "authorization_code");

            HttpEntity<MultiValueMap<String, String>> request = new HttpEntity<>(requestBody, headers);

            log.info("Exchanging authorization code for tokens");
            ResponseEntity<GoogleTokenResponse> response = restTemplate.postForEntity(
                    oauth2Properties.getTokenUri(),
                    request,
                    GoogleTokenResponse.class);

            if (response.getBody() == null) {
                throw new InvalidCredentialsException("Failed to exchange authorization code");
            }

            log.info("Successfully obtained tokens from Google");
            return response.getBody();
        } catch (Exception e) {
            log.error("Token exchange failed", e);
            throw new InvalidCredentialsException("Failed to exchange authorization code: " + e.getMessage());
        }
    }

    /**
     * Validate ID token by calling Google's tokeninfo endpoint
     */
    public GoogleTokenInfo validateIdToken(String idToken) {
        try {
            String url = oauth2Properties.getTokeninfoUri() + "?id_token=" + idToken;

            log.debug("Validating ID token with Google");
            ResponseEntity<GoogleTokenInfo> response = restTemplate.getForEntity(
                    url,
                    GoogleTokenInfo.class);

            GoogleTokenInfo tokenInfo = response.getBody();
            if (tokenInfo == null) {
                throw new InvalidCredentialsException("Token validation failed");
            }

            // Verify token is valid
            if (!Boolean.TRUE.equals(tokenInfo.getEmailVerified())) {
                throw new InvalidCredentialsException("Email not verified");
            }

            // Check if token is expired
            long currentTime = System.currentTimeMillis() / 1000;
            if (tokenInfo.getExpiresAt() != null && tokenInfo.getExpiresAt() < currentTime) {
                throw new InvalidCredentialsException("Token expired");
            }

            // Verify audience matches our client ID
            if (!oauth2Properties.getClientId().equals(tokenInfo.getAudience())) {
                throw new InvalidCredentialsException("Invalid token audience");
            }

            log.debug("ID token validated successfully for email: {}", tokenInfo.getEmail());
            return tokenInfo;
        } catch (Exception e) {
            log.error("ID token validation failed", e);
            throw new InvalidCredentialsException("Token validation failed: " + e.getMessage());
        }
    }

    /**
     * Validate access token by calling Google's tokeninfo endpoint
     */
    public GoogleTokenInfo validateAccessToken(String accessToken) {
        try {
            String url = oauth2Properties.getTokeninfoUri() + "?access_token=" + accessToken;

            log.debug("Validating access token with Google");
            ResponseEntity<GoogleTokenInfo> response = restTemplate.getForEntity(
                    url,
                    GoogleTokenInfo.class);

            GoogleTokenInfo tokenInfo = response.getBody();
            if (tokenInfo == null) {
                throw new InvalidCredentialsException("Access token validation failed");
            }

            // Check if token is expired
            long currentTime = System.currentTimeMillis() / 1000;
            if (tokenInfo.getExpiresAt() != null && tokenInfo.getExpiresAt() < currentTime) {
                throw new InvalidCredentialsException("Access token expired");
            }

            log.debug("Access token validated successfully");
            return tokenInfo;
        } catch (Exception e) {
            log.error("Access token validation failed", e);
            throw new InvalidCredentialsException("Access token validation failed: " + e.getMessage());
        }
    }

    /**
     * Refresh access token using refresh token
     */
    public GoogleTokenResponse refreshAccessToken(String refreshToken) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

            MultiValueMap<String, String> requestBody = new LinkedMultiValueMap<>();
            requestBody.add("refresh_token", refreshToken);
            requestBody.add("client_id", oauth2Properties.getClientId());
            requestBody.add("client_secret", oauth2Properties.getClientSecret());
            requestBody.add("grant_type", "refresh_token");

            HttpEntity<MultiValueMap<String, String>> request = new HttpEntity<>(requestBody, headers);

            log.info("Refreshing access token");
            ResponseEntity<GoogleTokenResponse> response = restTemplate.postForEntity(
                    oauth2Properties.getTokenUri(),
                    request,
                    GoogleTokenResponse.class);

            if (response.getBody() == null) {
                throw new InvalidCredentialsException("Failed to refresh access token");
            }

            log.info("Successfully refreshed access token");
            return response.getBody();
        } catch (Exception e) {
            log.error("Token refresh failed", e);
            throw new InvalidCredentialsException("Failed to refresh access token: " + e.getMessage());
        }
    }
}

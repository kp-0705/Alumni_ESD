package com.academic.erp.alumniregistration.controller;

import com.academic.erp.alumniregistration.config.OAuth2Properties;
import com.academic.erp.alumniregistration.dto.GoogleTokenResponse;
import com.academic.erp.alumniregistration.service.TokenService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.view.RedirectView;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

/*
  OAuth Controller
  Handles OAuth2 authorization code flow endpoints
 */
@RestController
@RequestMapping("/api/oauth")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "OAuth2 Authentication", description = "Google OAuth2 authorization code flow endpoints")
public class OAuthController {

    private final OAuth2Properties oauth2Properties;
    private final TokenService tokenService;

    // Step 1: Initiates OAuth2 flow by redirecting to Google

    @Operation(summary = "Initiate OAuth2 login", description = "Redirects user to Google OAuth2 authorization page")
    @GetMapping("/login")
    public RedirectView login() {
        log.info("Initiating OAuth2 login flow");

        String googleAuthUrl = buildGoogleAuthUrl();
        log.info("Redirecting to Google OAuth: {}", googleAuthUrl);

        return new RedirectView(googleAuthUrl);
    }

    // Step 2: OAuth2 callback - receives authorization code from Google

    @Operation(summary = "OAuth2 callback", description = "Handles Google OAuth2 callback, exchanges authorization code for tokens, and stores them in session")
    @GetMapping("/oauth2/callback")
    public RedirectView callback(
            @RequestParam("code") String code,
            HttpServletRequest request,
            HttpServletResponse response) {
        try {
            log.info("Received OAuth2 callback with authorization code");

            // Step 3: Exchange authorization code for tokens
            GoogleTokenResponse tokenResponse = tokenService.exchangeCodeForTokens(code);

            // Get or create session
            HttpSession session = request.getSession(true);

            // Store tokens in session
            session.setAttribute("access_token", tokenResponse.getAccessToken());
            session.setAttribute("id_token", tokenResponse.getIdToken());
            if (tokenResponse.getRefreshToken() != null) {
                session.setAttribute("refresh_token", tokenResponse.getRefreshToken());
            }

            log.info("Tokens stored in session. Session ID: {}", session.getId());

            // Set ID token in HTTP-only cookie
            Cookie idTokenCookie = new Cookie("google_id_token", tokenResponse.getIdToken());
            idTokenCookie.setHttpOnly(true);
            idTokenCookie.setSecure(false); // Set to true in production with HTTPS
            idTokenCookie.setPath("/");
            idTokenCookie.setMaxAge(24 * 60 * 60); // 24 hours
            idTokenCookie.setAttribute("SameSite", "Lax");
            response.addCookie(idTokenCookie);

            log.info("ID token set in HTTP-only cookie");

            // Redirect to frontend search page
            String frontendUrl = "http://localhost:3000/search";
            log.info("Redirecting to frontend: {}", frontendUrl);

            return new RedirectView(frontendUrl);
        } catch (Exception e) {
            log.error("OAuth2 callback failed", e);
            // Redirect to login page with error
            return new RedirectView("http://localhost:3000/login?error=authentication_failed");
        }
    }

    // Step 6: Logout - clears session and cookies
    @Operation(summary = "Sign out", description = "Invalidates user session and clears authentication cookies")
    @PostMapping("/signout")
    public void signout(HttpServletRequest request, HttpServletResponse response) {
        log.info("Processing logout");

        // Invalidate session
        HttpSession session = request.getSession(false);
        if (session != null) {
            session.invalidate();
            log.info("Session invalidated");
        }

        // Delete ID token cookie
        Cookie idTokenCookie = new Cookie("google_id_token", null);
        idTokenCookie.setHttpOnly(true);
        idTokenCookie.setPath("/");
        idTokenCookie.setMaxAge(0); // Delete cookie
        response.addCookie(idTokenCookie);

        log.info("Cookies cleared");
        response.setStatus(HttpServletResponse.SC_OK);
    }

    // Build Google OAuth authorization URL

    private String buildGoogleAuthUrl() {
        StringBuilder url = new StringBuilder(oauth2Properties.getAuthorizationUri());
        url.append("?client_id=").append(URLEncoder.encode(oauth2Properties.getClientId(), StandardCharsets.UTF_8));
        url.append("&redirect_uri=")
                .append(URLEncoder.encode(oauth2Properties.getRedirectUri(), StandardCharsets.UTF_8));
        url.append("&response_type=code");
        String scopes = oauth2Properties.getScopes().replace(",", " ");
        url.append("&scope=").append(URLEncoder.encode(scopes, StandardCharsets.UTF_8));
        url.append("&access_type=offline"); // Request refresh token
        url.append("&prompt=consent"); // Force consent to get refresh token

        return url.toString();
    }
}

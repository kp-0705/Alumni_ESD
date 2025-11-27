package com.academic.erp.alumniregistration.helper;

import com.academic.erp.alumniregistration.dto.GoogleTokenInfo;
import com.academic.erp.alumniregistration.service.TokenService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

/**
 * JWT Authentication Filter
 * Extracts and validates Google ID token from HTTP-only cookie
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    private final TokenService tokenService;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        // Handle CORS preflight requests
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            response.setStatus(HttpServletResponse.SC_OK);
            chain.doFilter(request, response);
            return;
        }

        // Extract ID token from cookie
        String idToken = extractIdTokenFromCookie(request);

        if (idToken != null) {
            try {
                // Validate ID token with Google
                GoogleTokenInfo tokenInfo = tokenService.validateIdToken(idToken);
                String email = tokenInfo.getEmail();

                if (email != null) {
                    // Create authentication object
                    UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(
                            email, null, null);

                    // Set authentication in SecurityContext
                    SecurityContextHolder.getContext().setAuthentication(authentication);
                    log.debug("User authenticated via Google ID token: {}", email);
                }
            } catch (Exception e) {
                log.debug("Google ID token validation failed: {}", e.getMessage());
                // Don't set authentication, let the request continue
                // Spring Security will handle unauthorized access
            }
        }

        // Continue the filter chain
        chain.doFilter(request, response);
    }

    /**
     * Extract ID token from HTTP-only cookie
     */
    private String extractIdTokenFromCookie(HttpServletRequest request) {
        Cookie[] cookies = request.getCookies();
        if (cookies != null) {
            for (Cookie cookie : cookies) {
                log.debug("Found cookie: {}", cookie.getName());
                if ("google_id_token".equals(cookie.getName())) {
                    return cookie.getValue();
                }
            }
        } else {
            log.debug("No cookies found in request");
        }
        return null;
    }
}

package com.cart.user.DTO;
import lombok.Data;

public class ResponseDTO {
    public static class JwtResponse {
        private String token;

        public JwtResponse(String token) {
            this.token = token;
        }

        public String getToken() {
            return token;
        }
    }
    @Data
    public class LoginRequest {
        private String username;
        private String password;
    }

}


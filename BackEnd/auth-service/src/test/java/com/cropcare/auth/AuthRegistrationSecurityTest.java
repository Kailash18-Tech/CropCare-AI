package com.cropcare.auth;

import com.cropcare.auth.config.SecurityConfig;
import com.cropcare.auth.controller.AuthController;
import com.cropcare.auth.entity.AccountStatus;
import com.cropcare.auth.entity.Role;
import com.cropcare.auth.entity.UserCredential;
import com.cropcare.auth.exception.GlobalExceptionHandler;
import com.cropcare.auth.repository.UserCredentialRepository;
import com.cropcare.auth.security.JwtAuthenticationFilter;
import com.cropcare.auth.security.JwtService;
import com.cropcare.auth.service.AuthService;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(controllers = AuthController.class)
@Import({SecurityConfig.class, AuthService.class, GlobalExceptionHandler.class, JwtAuthenticationFilter.class})
class AuthRegistrationSecurityTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @MockitoBean
    private UserCredentialRepository userRepository;

    @MockitoBean
    private JwtService jwtService;

    private UserCredential stubSaveWithId(long id) {
        when(userRepository.existsByEmail(anyString())).thenReturn(false);
        when(userRepository.save(any(UserCredential.class))).thenAnswer(inv -> {
            UserCredential u = inv.getArgument(0);
            u.setUserId(id);
            return u;
        });
        return null;
    }

    @Test
    void publicRegisterWithFarmerRoleCreatesFarmer() throws Exception {
        stubSaveWithId(201L);

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"f@test.com\",\"password\":\"pass123\",\"role\":\"FARMER\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.userId").value(201));

        ArgumentCaptor<UserCredential> captor = ArgumentCaptor.forClass(UserCredential.class);
        verify(userRepository).save(captor.capture());
        assertThat(captor.getValue().getRole()).isEqualTo(Role.FARMER);
        assertThat(captor.getValue().getStatus()).isEqualTo(AccountStatus.ACTIVE);
    }

    @Test
    void publicRegisterWithAdminRoleForcesFarmer() throws Exception {
        stubSaveWithId(202L);

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"a@test.com\",\"password\":\"pass123\",\"role\":\"ADMIN\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.userId").value(202));

        ArgumentCaptor<UserCredential> captor = ArgumentCaptor.forClass(UserCredential.class);
        verify(userRepository).save(captor.capture());
        assertThat(captor.getValue().getRole()).isEqualTo(Role.FARMER);
    }

    @Test
    void publicRegisterWithOfficerRoleForcesFarmer() throws Exception {
        stubSaveWithId(203L);

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"o@test.com\",\"password\":\"pass123\",\"role\":\"OFFICER\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.userId").value(203));

        ArgumentCaptor<UserCredential> captor = ArgumentCaptor.forClass(UserCredential.class);
        verify(userRepository).save(captor.capture());
        assertThat(captor.getValue().getRole()).isEqualTo(Role.FARMER);
    }

    @Test
    void publicRegisterWithoutRoleCreatesFarmer() throws Exception {
        stubSaveWithId(204L);

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"n@test.com\",\"password\":\"pass123\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.userId").value(204));

        ArgumentCaptor<UserCredential> captor = ArgumentCaptor.forClass(UserCredential.class);
        verify(userRepository).save(captor.capture());
        assertThat(captor.getValue().getRole()).isEqualTo(Role.FARMER);
    }

    @Test
    void adminEndpointRejectsUnauthenticated() throws Exception {
        mockMvc.perform(post("/api/auth/admin/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"newadmin@test.com\",\"password\":\"pass123\",\"role\":\"ADMIN\"}"))
                .andExpect(status().isForbidden());
    }

    @Test
    @WithMockUser(username = "farmer@test.com", roles = "FARMER")
    void adminEndpointRejectsFarmer() throws Exception {
        mockMvc.perform(post("/api/auth/admin/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"newadmin@test.com\",\"password\":\"pass123\",\"role\":\"ADMIN\"}"))
                .andExpect(status().isForbidden());
    }

    @Test
    @WithMockUser(username = "officer@test.com", roles = "OFFICER")
    void adminEndpointRejectsOfficer() throws Exception {
        mockMvc.perform(post("/api/auth/admin/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"newadmin@test.com\",\"password\":\"pass123\",\"role\":\"ADMIN\"}"))
                .andExpect(status().isForbidden());
    }

    @Test
    @WithMockUser(username = "admin@test.com", roles = "ADMIN")
    void adminEndpointAllowsAdminToCreateAdmin() throws Exception {
        stubSaveWithId(301L);

        mockMvc.perform(post("/api/auth/admin/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"newadmin@test.com\",\"password\":\"pass123\",\"role\":\"ADMIN\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.userId").value(301));

        ArgumentCaptor<UserCredential> captor = ArgumentCaptor.forClass(UserCredential.class);
        verify(userRepository).save(captor.capture());
        assertThat(captor.getValue().getRole()).isEqualTo(Role.ADMIN);
    }

    @Test
    @WithMockUser(username = "admin@test.com", roles = "ADMIN")
    void adminEndpointAllowsAdminToCreateOfficer() throws Exception {
        stubSaveWithId(302L);

        mockMvc.perform(post("/api/auth/admin/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"newofficer@test.com\",\"password\":\"pass123\",\"role\":\"OFFICER\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.userId").value(302));

        ArgumentCaptor<UserCredential> captor = ArgumentCaptor.forClass(UserCredential.class);
        verify(userRepository).save(captor.capture());
        assertThat(captor.getValue().getRole()).isEqualTo(Role.OFFICER);
    }

    @Test
    @WithMockUser(username = "admin@test.com", roles = "ADMIN")
    void adminEndpointRejectsFarmerAndMissingRole() throws Exception {
        mockMvc.perform(post("/api/auth/admin/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"f2@test.com\",\"password\":\"pass123\",\"role\":\"FARMER\"}"))
                .andExpect(status().isBadRequest());

        mockMvc.perform(post("/api/auth/admin/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"f3@test.com\",\"password\":\"pass123\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void loginWorksForAdminOfficerAndFarmerRoles() throws Exception {
        for (Role role : Role.values()) {
            UserCredential user = new UserCredential(
                    role.name().toLowerCase() + "@test.com",
                    passwordEncoder.encode("secret123"),
                    role,
                    AccountStatus.ACTIVE,
                    LocalDateTime.now()
            );
            user.setUserId((long) role.ordinal() + 10);
            when(userRepository.findByEmail(user.getEmail())).thenReturn(Optional.of(user));
            when(jwtService.generateToken(user)).thenReturn("mock-jwt-" + role.name());

            mockMvc.perform(post("/api/auth/login")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("{\"email\":\"" + user.getEmail() + "\",\"password\":\"secret123\"}"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.role").value(role.name()))
                    .andExpect(jsonPath("$.userId").value(user.getUserId()));
        }
    }
}

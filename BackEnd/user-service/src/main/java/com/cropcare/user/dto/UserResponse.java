package com.cropcare.user.dto;

import com.cropcare.user.entity.Role;

public class UserResponse {

    private Long userId;
    private String fullName;
    private String email;
    private String phone;
    private String profilePhoto;
    private String address;
    private String district;
    private String state;
    private Role role;

    public UserResponse() {
    }

    public UserResponse(Long userId,
                        String fullName,
                        String email,
                        String phone,
                        String profilePhoto,
                        String address,
                        String district,
                        String state,
                        Role role) {

        this.userId = userId;
        this.fullName = fullName;
        this.email = email;
        this.phone = phone;
        this.profilePhoto = profilePhoto;
        this.address = address;
        this.district = district;
        this.state = state;
        this.role = role;
    }

    public Long getUserId() {
        return userId;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public String getProfilePhoto() {
        return profilePhoto;
    }

    public String getAddress() {
        return address;
    }

    public String getDistrict() {
        return district;
    }

    public String getState() {
        return state;
    }

    public Role getRole() {
        return role;
    }
}
package com.cropcare.disease.exception;

public class DiseaseNotFoundException extends RuntimeException {

    public DiseaseNotFoundException(String message) {
        super(message);
    }
}
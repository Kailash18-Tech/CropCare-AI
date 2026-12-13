package com.cropcare.soil.exception;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(SoilNotFoundException.class)
	public ResponseEntity<Map<String, String>> handleSoilNotFound(
			SoilNotFoundException exception) {

		Map<String, String> response = new HashMap<>();

		response.put("error", "Soil record not found");
		response.put("message", exception.getMessage());

		return ResponseEntity
				.status(HttpStatus.NOT_FOUND)
				.body(response);
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<Map<String, String>> handleValidationException(
			MethodArgumentNotValidException exception) {

		Map<String, String> errors = new HashMap<>();

		exception.getBindingResult()
				.getFieldErrors()
				.forEach(error ->
					errors.put(
						error.getField(),
						error.getDefaultMessage()
					)
				);

		return ResponseEntity
				.status(HttpStatus.BAD_REQUEST)
				.body(errors);
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<Map<String, String>> handleGeneralException(
			Exception exception) {

		Map<String, String> response = new HashMap<>();

		response.put("error", "Internal Server Error");
		response.put("message", exception.getMessage());

		return ResponseEntity
				.status(HttpStatus.INTERNAL_SERVER_ERROR)
				.body(response);
	}
}
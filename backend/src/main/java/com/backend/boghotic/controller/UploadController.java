package com.backend.boghotic.controller;

import com.backend.boghotic.service.CloudinaryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/upload")
@RequiredArgsConstructor
public class UploadController {

    private final CloudinaryService cloudinaryService;

    @PostMapping
    public ResponseEntity<?> uploadImage(@RequestParam("file") MultipartFile file) {
        try {
            if (file == null || file.isEmpty()) {
                return ResponseEntity.badRequest().body("Debes seleccionar una imagen");
            }

            String contentType = file.getContentType();

            if (contentType == null || !contentType.startsWith("image/")) {
                return ResponseEntity.badRequest().body("Solo se permiten archivos de imagen");
            }

            Map data = cloudinaryService.uploadFile(file);

            return ResponseEntity.ok(Map.of(
                    "imageUrl", data.get("secure_url"),
                    "publicId", data.get("public_id")));

        } catch (Exception e) {
            return ResponseEntity.badRequest().body("No se pudo subir la imagen");
        }
    }
}
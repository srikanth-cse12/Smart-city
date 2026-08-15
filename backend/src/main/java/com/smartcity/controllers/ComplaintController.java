package com.smartcity.controllers;

import com.smartcity.models.Complaint;
import com.smartcity.models.User;
import com.smartcity.services.ComplaintService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/complaints")
@RequiredArgsConstructor
public class ComplaintController {

    private final ComplaintService service;

    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<Complaint> createComplaint(
            @ModelAttribute Complaint complaint,
            @RequestParam(value = "file", required = false) org.springframework.web.multipart.MultipartFile file,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(service.createComplaint(complaint, user, file));
    }

    @GetMapping
    public ResponseEntity<List<Complaint>> getMyComplaints(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(service.getComplaintsByUser(user));
    }

    @GetMapping("/admin/all")
    public ResponseEntity<List<Complaint>> getAllComplaints() {
        return ResponseEntity.ok(service.getAllComplaints());
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Complaint> updateStatus(@PathVariable @org.springframework.lang.NonNull Long id, @RequestParam Complaint.Status status) {
        return ResponseEntity.ok(service.updateComplaintStatus(id, status));
    }
}

package com.smartcity.services;

import com.smartcity.models.Complaint;
import com.smartcity.models.User;
import com.smartcity.repositories.ComplaintRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ComplaintService {
    private final ComplaintRepository repository;

    public Complaint createComplaint(Complaint complaint, User user, org.springframework.web.multipart.MultipartFile file) {
        // AI Service integration removed as per user request
        complaint.setCitizen(user);

        if (file != null && !file.isEmpty()) {
            try {
                String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
                java.nio.file.Path uploadPath = java.nio.file.Paths.get("uploads");
                if (!java.nio.file.Files.exists(uploadPath)) {
                    java.nio.file.Files.createDirectories(uploadPath);
                }
                java.nio.file.Files.copy(file.getInputStream(), uploadPath.resolve(fileName), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
                complaint.setImageUrl("/uploads/" + fileName);
            } catch (java.io.IOException e) {
                throw new RuntimeException("Could not store file", e);
            }
        }
        
        return repository.save(complaint);
    }

    public List<Complaint> getAllComplaints() {
        return repository.findAll();
    }

    public List<Complaint> getComplaintsByUser(User user) {
        return repository.findByCitizen(user);
    }

    public Complaint updateComplaintStatus(@org.springframework.lang.NonNull Long id, Complaint.Status status) {
        Complaint complaint = repository.findById(id).orElseThrow();
        complaint.setStatus(status);
        return repository.save(complaint);
    }
}

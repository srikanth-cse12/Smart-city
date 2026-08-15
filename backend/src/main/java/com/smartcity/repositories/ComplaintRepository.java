package com.smartcity.repositories;

import com.smartcity.models.Complaint;
import com.smartcity.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByCitizen(User citizen);
    List<Complaint> findByStatus(Complaint.Status status);
}
